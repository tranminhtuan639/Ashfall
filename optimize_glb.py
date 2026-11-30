#!/usr/bin/env python3
"""Optimize Ashfall's source GLB textures in place. Requires Pillow."""

import io
import json
import struct
from pathlib import Path

from PIL import Image


ASSETS = Path(__file__).resolve().parent / "assets"
TEXTURE_LIMITS = {
    "heroine-coop.glb": {"baseColorTexture": 2048},
    "m416-ice-viewmodel.glb": {
        "baseColorTexture": 2048,
        "normalTexture": 1024,
        "metallicRoughnessTexture": 1024,
    },
}


def texture_roles(model):
    roles = {}

    def visit(material):
        for key, value in material.items():
            if isinstance(value, dict):
                if key.endswith("Texture") and "index" in value:
                    source = model["textures"][value["index"]].get("source")
                    roles.setdefault(source, set()).add(key)
                else:
                    visit(value)

    for material in model["materials"]:
        visit(material)
    return roles


def optimize_image(payload, roles, limits):
    if len(roles) != 1 or not roles <= limits.keys():
        return None
    role = next(iter(roles))
    with Image.open(io.BytesIO(payload)) as image:
        resize = max(image.size) > limits[role]
        jpeg = role == "baseColorTexture" and image.mode == "RGB"
        if not resize and (not jpeg or image.format == "JPEG"):
            return None
        if resize:
            image.thumbnail((limits[role], limits[role]), Image.Resampling.LANCZOS)
        with io.BytesIO() as result:
            if jpeg:
                image.save(result, "JPEG", quality=92, subsampling=0, optimize=True)
            else:
                image.save(result, "PNG", optimize=True)
            encoded = result.getvalue()
        if resize or len(encoded) < len(payload):
            return encoded, "image/jpeg" if jpeg else "image/png"
    return None


def optimize_glb(path, limits):
    original = path.read_bytes()
    magic, version, size, json_size, json_kind = struct.unpack_from("<4sIIII", original)
    if (magic, version, size, json_kind) != (b"glTF", 2, len(original), 0x4E4F534A):
        raise ValueError(f"Unsupported GLB header in {path}")
    bin_size, bin_kind = struct.unpack_from("<II", original, 20 + json_size)
    if bin_kind != 0x004E4942 or 28 + json_size + bin_size != len(original):
        raise ValueError(f"Expected one binary chunk in {path}")
    model = json.loads(original[20:20 + json_size])
    if len(model["buffers"]) != 1:
        raise ValueError(f"Expected one buffer in {path}")
    binary = memoryview(original)[28 + json_size:]
    views = model["bufferViews"]
    payloads = [binary[v.get("byteOffset", 0):v.get("byteOffset", 0) + v["byteLength"]] for v in views]
    roles = texture_roles(model)
    changed = False
    for index, image in enumerate(model["images"]):
        view = image["bufferView"]
        optimized = optimize_image(payloads[view], roles.get(index, set()), limits)
        if optimized:
            payloads[view], image["mimeType"] = optimized
            changed = True

    if not changed:
        return len(original), len(original)
    packed = bytearray()
    for view, payload in zip(views, payloads, strict=True):
        view["byteOffset"] = len(packed)
        view["byteLength"] = len(payload)
        packed.extend(payload)
        packed.extend(b"\0" * (-len(packed) % 4))
    model["buffers"][0]["byteLength"] = len(packed)
    metadata = json.dumps(model, separators=(",", ":")).encode("utf-8")
    metadata += b" " * (-len(metadata) % 4)
    size = 28 + len(metadata) + len(packed)
    header = struct.pack("<4s4I", b"glTF", 2, size, len(metadata), json_kind)
    path.write_bytes(header + metadata + struct.pack("<II", len(packed), bin_kind) + packed)
    return len(original), size


if __name__ == "__main__":
    for name, limits in TEXTURE_LIMITS.items():
        before, after = optimize_glb(ASSETS / name, limits)
        print(f"{name}: {before:,} -> {after:,} bytes")

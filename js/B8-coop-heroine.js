  // Nhân vật nữ mới (Mixamo): model + 8 animation trong assets/heroine-coop.glb.
  // Cùng giao diện trả về như createRavenCoopAvatar: { root, update, rifle }.
  let heroineAvatarBuffer;
  async function createHeroineCoopAvatar() {
    heroineAvatarBuffer ||= fetch("./assets/heroine-coop.glb").then(response => {
      if (!response.ok) throw new Error("Heroine avatar asset unavailable");
      return response.arrayBuffer();
    }).catch(error => {
      heroineAvatarBuffer = null;
      throw error;
    });
    const buffer = await heroineAvatarBuffer;
    const header = new DataView(buffer);
    if (header.getUint32(0, true) !== 0x46546c67 || header.getUint32(4, true) !== 2) {
      throw new Error("Invalid heroine GLB");
    }
    const jsonSize = header.getUint32(12, true);
    const data = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, jsonSize)));
    const binary = jsonSize + 28;
    const types = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
    const sizes = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
    const attributes = { POSITION: "position", NORMAL: "normal", TEXCOORD_0: "uv", JOINTS_0: "skinIndex", WEIGHTS_0: "skinWeight" };
    function accessor(index) {
      const entry = data.accessors[index], view = data.bufferViews[entry.bufferView];
      const itemSize = sizes[entry.type], Type = types[entry.componentType];
      if (entry.sparse || (view.byteStride && view.byteStride !== itemSize * Type.BYTES_PER_ELEMENT)) {
        throw new Error("Unsupported heroine accessor");
      }
      const start = binary + (view.byteOffset || 0) + (entry.byteOffset || 0);
      // Dữ liệu glb không đảm bảo căn lề 4 byte -> sao chép nếu lệch.
      const array = start % Type.BYTES_PER_ELEMENT === 0
        ? new Type(buffer, start, entry.count * itemSize)
        : new Type(buffer.slice(start, start + entry.count * itemSize * Type.BYTES_PER_ELEMENT));
      return new lt.BufferAttribute(array, itemSize, !!entry.normalized);
    }
    const images = await Promise.all(data.images.map(async image => {
      const view = data.bufferViews[image.bufferView];
      const bytes = new Uint8Array(buffer, binary + (view.byteOffset || 0), view.byteLength);
      const url = URL.createObjectURL(new Blob([bytes], { type: image.mimeType }));
      try {
        const element = new Image();
        element.src = url;
        await element.decode();
        return element;
      } finally {
        URL.revokeObjectURL(url);
      }
    }));
    const textureCache = new Map();
    function texture(ref, color = lt.NoColorSpace) {
      if (!ref) return null;
      const key = [ref.index, color].join("/");
      if (textureCache.has(key)) return textureCache.get(key);
      const result = new lt.Texture(images[data.textures[ref.index].source]);
      result.colorSpace = color;
      result.flipY = false;
      result.anisotropy = 4;
      result.needsUpdate = true;
      textureCache.set(key, result);
      return result;
    }
    const materials = data.materials.map(material => {
      const pbr = material.pbrMetallicRoughness || {};
      return new lt.MeshStandardMaterial({
        color: new lt.Color().fromArray(pbr.baseColorFactor || [1, 1, 1, 1]),
        map: texture(pbr.baseColorTexture, lt.SRGBColorSpace),
        normalMap: texture(material.normalTexture),
        side: lt.FrontSide,
        // Blender xuất metallic=0 nếu không có map; giữ mờ nhẹ để không bóng như nhựa.
        metalness: Math.min(pbr.metallicFactor ?? 0, .3), roughness: pbr.roughnessFactor ?? .8,
      });
    });
    const joints = new Set(data.skins.flatMap(skin => skin.joints));
    const nodes = data.nodes.map((node, index) => {
      const object = joints.has(index) ? new lt.Bone() : new lt.Group();
      object.name = node.name || "";
      if (node.matrix) new lt.Matrix4().fromArray(node.matrix)
        .decompose(object.position, object.quaternion, object.scale);
      if (node.translation) object.position.fromArray(node.translation);
      if (node.rotation) object.quaternion.fromArray(node.rotation);
      if (node.scale) object.scale.fromArray(node.scale);
      return object;
    });
    const root = new lt.Group();
    root.name = "HeroineCoop";
    const rig = new lt.Group();
    root.add(rig);
    const skins = data.skins.map(skin => {
      const inverses = accessor(skin.inverseBindMatrices).array;
      return new lt.Skeleton(skin.joints.map(id => nodes[id]),
        skin.joints.map((_, id) => new lt.Matrix4().fromArray(inverses, id * 16)));
    });
    data.nodes.forEach((node, id) => {
      for (const child of node.children || []) nodes[id].add(nodes[child]);
      if (node.mesh == null) return;
      for (const part of data.meshes[node.mesh].primitives) {
        const geometry = new lt.BufferGeometry();
        for (const [key, index] of Object.entries(part.attributes)) {
          if (attributes[key]) geometry.setAttribute(attributes[key], accessor(index));
        }
        if (part.indices != null) geometry.setIndex(accessor(part.indices));
        const skinned = node.skin != null;
        const mesh = skinned ? new lt.SkinnedMesh(geometry, materials[part.material]) :
          new lt.Mesh(geometry, materials[part.material]);
        nodes[id].add(mesh);
        if (skinned) {
          mesh.bind(skins[node.skin], new lt.Matrix4());
          mesh.frustumCulled = false;
        }
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    for (const id of data.scenes[data.scene || 0].nodes) rig.add(nodes[id]);
    const mixer = new lt.AnimationMixer(rig);
    const paths = { rotation: "quaternion", translation: "position", scale: "scale" };
    const actions = new Map(data.animations.map(clip => {
      const tracks = clip.channels.map(({ sampler, target }) => {
        const source = clip.samplers[sampler];
        const Track = target.path === "rotation" ? lt.QuaternionKeyframeTrack : lt.VectorKeyframeTrack;
        return new Track(nodes[target.node].uuid + "." + paths[target.path],
          accessor(source.input).array, accessor(source.output).array,
          source.interpolation === "STEP" ? lt.InterpolateDiscrete : lt.InterpolateLinear);
      });
      return [clip.name, mixer.clipAction(new lt.AnimationClip(clip.name, -1, tracks))];
    }));
    const reload = actions.get("Rifle Reload");
    const idle = actions.get("Rifle Idle");
    idle.play();
    mixer.update(0);
    // Mixamo xuất ra mặt về +Z; game quy ước nhân vật nhìn về -Z khi yaw = 0.
    rig.rotation.y = Math.PI;
    rig.updateMatrixWorld(true);
    const bounds = new lt.Box3().setFromObject(rig, true);
    const referenceHeight = bounds.max.y - bounds.min.y;
    if (!Number.isFinite(referenceHeight) || referenceHeight <= 0) throw new Error("Invalid heroine height");
    const scale = 1.72 / referenceHeight;
    rig.scale.setScalar(scale);
    rig.position.y = -bounds.min.y * scale;

    // Súng đơn giản gắn vào tay phải (model Mixamo không kèm súng).
    const rifle = new lt.Group();
    rifle.name = "HeroineRifle";
    const hand = rig.getObjectByName("mixamorig:RightHand");
    const palm = rig.getObjectByName("mixamorig:RightHandMiddle1");
    if (hand && palm) {
      // UPDATE_V2: model M416 thật (tách từ súng của Raven, assets/m416-ice.glb).
      // Nếu tải lỗi thì dùng khẩu dựng bằng khối làm dự phòng.
      const gun = await loadHeroineM416().catch(error => {
        console.warn("[Ashfall co-op] M416 model unavailable, using fallback", error);
        const fallback = buildHeroineM416();
        fallback.position.set(0, .043, -.05);
        return fallback;
      });
      rifle.add(gun);
      hand.add(rifle);
      // Bù tỉ lệ của bone (armature Mixamo thường là cm * 0.01) để súng ra đúng kích thước mét.
      rig.updateMatrixWorld(true);
      rifle.scale.setScalar(1 / hand.getWorldScale(new lt.Vector3()).x);
      // Ở tư thế đứng yên, xoay súng để nòng chĩa về phía trước (-Z) và đặt tại lòng bàn tay.
      const handRotation = hand.getWorldQuaternion(new lt.Quaternion());
      rifle.quaternion.copy(handRotation.invert()).multiply(new lt.Quaternion(0, 1, 0, 0));
      rifle.position.copy(hand.worldToLocal(palm.getWorldPosition(new lt.Vector3())));
    }

    let active = idle;
    function update(dt, state) {
      const name = state.dead ? "Death" : state.reload >= 0 ? "Rifle Reload" : state.move;
      const next = actions.get(name) || idle;
      if (active !== next) {
        active.fadeOut(.12);
        const once = next === reload || name === "Death";
        next.reset().setLoop(once ? lt.LoopOnce : lt.LoopRepeat, once ? 1 : Infinity);
        next.clampWhenFinished = once;
        next.fadeIn(.12).play();
        active = next;
      }
      // Animation Mixamo "in place": tốc độ di chuyển tham chiếu để chỉnh nhịp chân cho khớp.
      const speedRef = { "Rifle Walk Forward": 1.4, "Rifle Walk Backward": 1.2,
        "Rifle Strafe Left": 1.2, "Rifle Strafe Right": 1.2, "Rifle Sprint": 5 }[name];
      next.setEffectiveTimeScale(speedRef ? lt.MathUtils.clamp(state.speed / speedRef, .65, 2.5) : 1);
      next.paused = false;
      mixer.update(dt);
      root.rotation.y = state.yaw;
    }
    return { root, update, rifle };
  }

  // UPDATE_V2: M416 Băng cho model nữ (đồng đội nhìn thấy). Trục súng: +Z là nòng, +Y hướng lên,
  // gốc toạ độ nằm ở tay cầm. Màu băng sáng + kim loại tối để dễ nhận ra trong đấu trường.
  function buildHeroineM416() {
    const gun = new lt.Group();
    gun.name = "HeroineM416";
    const metal = new lt.MeshStandardMaterial({ color: 0x2b3238, roughness: .42, metalness: .75 });
    const polymer = new lt.MeshStandardMaterial({ color: 0x1b1f23, roughness: .8, metalness: .1 });
    const ice = new lt.MeshStandardMaterial({
      color: 0x9fdcf2, emissive: 0x1f6f8f, emissiveIntensity: .45, roughness: .28, metalness: .2,
    });
    const glow = new lt.MeshBasicMaterial({ color: 0xff3825, toneMapped: false });
    const part = (geometry, material, x, y, z, rx = 0) => {
      const mesh = new lt.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      mesh.rotation.x = rx;
      mesh.castShadow = true;
      gun.add(mesh);
      return mesh;
    };
    const box = (w, h, d) => new lt.BoxGeometry(w, h, d);
    const tube = (r, len, seg = 12) => new lt.CylinderGeometry(r, r, len, seg);
    // thân trên / dưới
    part(box(.058, .062, .34), metal, 0, .05, .06);
    part(box(.054, .05, .2), metal, 0, .005, .02);
    // ray Picatinny + ống ngắm red dot
    part(box(.03, .012, .36), polymer, 0, .088, .08);
    part(box(.05, .05, .07), metal, 0, .12, .04);
    part(tube(.022, .05, 16), polymer, 0, .125, .04, Math.PI / 2);
    part(new lt.CircleGeometry(.006, 12), glow, 0, .125, .066);
    // ốp lót tay băng + nòng + loa che lửa
    part(box(.066, .066, .26), ice, 0, .045, .36);
    part(tube(.011, .2), metal, 0, .05, .58, Math.PI / 2);
    part(tube(.016, .06), polymer, 0, .05, .7, Math.PI / 2);
    // băng đạn cong, tay cầm, cò
    const mag = part(box(.036, .17, .07), ice, 0, -.08, .13);
    mag.rotation.x = -.22;
    const grip = part(box(.036, .11, .05), polymer, 0, -.045, -.04);
    grip.rotation.x = .28;
    part(box(.012, .03, .04), metal, 0, -.02, .03);
    // ống báng + báng băng
    part(tube(.014, .16), metal, 0, .05, -.17, Math.PI / 2);
    part(box(.05, .1, .13), ice, 0, .03, -.3);
    part(box(.054, .11, .02), polymer, 0, .028, -.37);
    return gun;
  }

  // UPDATE_V2: tải M416 thật cho model nữ. Trong file GLB nòng súng hướng +X, +Y hướng lên;
  // đổi sang quy ước của rifle (+Z là nòng, gốc ở tay cầm) và thu về chiều dài ~0.88 m.
  let heroineM416Data;
  async function loadHeroineM416() {
    heroineM416Data ||= (async () => {
      const response = await fetch("./assets/m416-ice.glb");
      if (!response.ok) throw new Error("M416 asset unavailable");
      const buffer = await response.arrayBuffer();
      const view = new DataView(buffer);
      if (view.getUint32(0, true) !== 0x46546c67) throw new Error("Invalid M416 GLB");
      const jsonSize = view.getUint32(12, true);
      const data = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, jsonSize)));
      const binary = 20 + jsonSize + 8;
      const types = { 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
      const sizes = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
      const accessor = index => {
        const a = data.accessors[index], v = data.bufferViews[a.bufferView];
        const Type = types[a.componentType];
        return new Type(buffer.slice(binary + v.byteOffset, binary + v.byteOffset + v.byteLength), 0, a.count * sizes[a.type]);
      };
      const textures = await Promise.all(data.textures.map(async texture => {
        const image = data.images[texture.source], v = data.bufferViews[image.bufferView];
        const bitmap = await createImageBitmap(new Blob([new Uint8Array(buffer, binary + v.byteOffset, v.byteLength)],
          { type: image.mimeType }));
        const map = new lt.Texture(bitmap);
        map.flipY = false;
        map.wrapS = map.wrapT = lt.RepeatWrapping;
        map.anisotropy = 4;
        map.needsUpdate = true;
        return map;
      }));
      const materials = data.materials.map(m => {
        const pbr = m.pbrMetallicRoughness || {};
        const map = textures[pbr.baseColorTexture?.index];
        if (map) map.colorSpace = lt.SRGBColorSpace;
        const mr = textures[pbr.metallicRoughnessTexture?.index];
        return new lt.MeshStandardMaterial({
          map, normalMap: textures[m.normalTexture?.index], roughnessMap: mr, metalnessMap: mr,
          roughness: 1, metalness: 1, side: m.doubleSided ? lt.DoubleSide : lt.FrontSide,
        });
      });
      const meshes = data.nodes.filter(node => node.mesh != null).map(node => {
        const primitive = data.meshes[node.mesh].primitives[0];
        const geometry = new lt.BufferGeometry();
        geometry.setAttribute("position", new lt.BufferAttribute(accessor(primitive.attributes.POSITION), 3));
        geometry.setAttribute("normal", new lt.BufferAttribute(accessor(primitive.attributes.NORMAL), 3));
        geometry.setAttribute("uv", new lt.BufferAttribute(accessor(primitive.attributes.TEXCOORD_0), 2));
        if (primitive.indices != null) geometry.setIndex(new lt.BufferAttribute(accessor(primitive.indices), 1));
        return { name: node.name, geometry, material: materials[primitive.material] };
      });
      return meshes;
    })().catch(error => {
      heroineM416Data = null;
      throw error;
    });
    const parts = await heroineM416Data;
    const gun = new lt.Group();
    gun.name = "HeroineM416";
    const model = new lt.Group();
    for (const part of parts) {
      const mesh = new lt.Mesh(part.geometry, part.material);
      mesh.name = part.name;
      mesh.castShadow = true;
      model.add(mesh);
    }
    model.rotation.y = -Math.PI / 2; // +X (nòng) -> +Z
    model.scale.setScalar(.74);
    // Điểm tay cầm trong toạ độ của file GLB -> đưa về gốc rifle.
    const grip = new lt.Vector3(-.1, .1, 0).applyEuler(model.rotation).multiplyScalar(.74);
    model.position.copy(grip).negate();
    gun.add(model);
    return gun;
  }

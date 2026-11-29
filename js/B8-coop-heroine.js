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
      const dark = new lt.MeshStandardMaterial({ color: 0x20262b, roughness: .55, metalness: .5 });
      const gun = new lt.Group();
      const body = new lt.Mesh(new lt.BoxGeometry(.07, .09, .78), dark);
      body.position.set(0, 0, .22);
      const barrel = new lt.Mesh(new lt.CylinderGeometry(.014, .014, .38, 8), dark);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, .015, .68);
      const magazine = new lt.Mesh(new lt.BoxGeometry(.05, .17, .08), dark);
      magazine.position.set(0, -.12, .18);
      gun.add(body, barrel, magazine);
      gun.scale.setScalar(.85);
      gun.position.set(0, .043, -.05); // tay cầm nằm tại gốc của rifle
      rifle.add(gun);
      // Bone ở đơn vị cm * 0.01 của armature -> bù lại để súng ra đúng mét.
      rifle.scale.setScalar(1 / (.01 * scale));
      hand.add(rifle);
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

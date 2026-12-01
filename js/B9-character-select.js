  const ashfallCharacters = Object.freeze({
    raven: Object.freeze({ name: "Raven", weapon: ashfallM416, sprintSpeed: 7.5 }),
    operator: Object.freeze({ name: "Triple-T", woodenHands: true, weapon: ashfallAK47Gold, sprintSpeed: 6.4 }),
  });

  // UPDATE_V2: thông tin hiển thị trên thẻ chọn nhân vật (không ảnh hưởng gameplay).
  const ashfallCharacterCards = {
    raven: {
      role: ["Xạ thủ băng giá", "Frost marksman"],
      blurb: ["Nhanh nhẹn, cơ động. Đặt súng máy băng làm chậm và kìm chân kẻ địch.",
        "Fast and mobile. Deploys an ice sentry that slows and pins enemies down."],
      skill: ["Súng máy băng", "Ice sentry"],
      stats: [[["Tốc độ", "Speed"], 0.9], [["Sinh lực", "Health"], 0.62], [["Khống chế", "Control"], 0.85]],
      model: () => createHeroineCoopAvatar(),
    },
    operator: {
      role: ["Chiến binh gỗ", "Timber brawler"],
      blurb: ["Lì đòn, hỏa lực nặng. Triệu hồi tối đa bốn Ankylo gỗ chiến đấu cùng bạn.",
        "Tough with heavy firepower. Summons or replenishes up to four wooden Ankylos."],
      skill: ["Triệu hồi Ankylo gỗ", "Summon wooden Ankylos"],
      stats: [[["Tốc độ", "Speed"], 0.66], [["Sinh lực", "Health"], 0.8], [["Đồng minh", "Allies"], 0.9]],
      model: () => createTripleTCoopAvatar(),
    },
  };
  const pickL = pair => L(pair[0], pair[1]);
  const characterKey = character => Object.keys(ashfallCharacters).find(key => ashfallCharacters[key] === character);
  function preferredAshfallCharacter(key) {
    if (Object.hasOwn(ashfallCharacters, key)) return ashfallCharacters[key];
    try {
      const saved = localStorage.getItem("ashfall.character");
      if (Object.hasOwn(ashfallCharacters, saved)) return ashfallCharacters[saved];
    } catch {}
    return ashfallCharacters.raven;
  }
  function navigateAshfallMode(mode, character) {
    const url = new URL(location.href);
    url.searchParams.set("lan", mode);
    url.searchParams.delete("soloRestart");
    const key = characterKey(character);
    if (key) url.searchParams.set("operative", key);
    else url.searchParams.delete("operative");
    location.replace(url);
  }

  async function pickAshfallCharacterFromMenu(root, button) {
    if (root.inert) return null;
    root.inert = true;
    vM.hidden = false;
    vM.classList.remove("done");
    try {
      return await chooseAshfallCharacter(vM);
    } finally {
      vM.classList.add("done");
      vM.hidden = true;
      root.inert = false;
      button.focus();
    }
  }

  // Xem trước model 3D của nhân vật (xoay nhẹ, tư thế cầm súng) trong thẻ chọn.
  function mountCharacterPreview(canvas, key) {
    let stopped = false, frame = 0, renderer = null;
    const stop = () => {
      stopped = true;
      cancelAnimationFrame(frame);
      if (renderer) { renderer.dispose(); renderer.forceContextLoss(); renderer = null; }
    };
    (async () => {
      const model = await ashfallCharacterCards[key].model();
      if (stopped) return;
      renderer = new lt.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
      renderer.toneMapping = lt.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      const scene = new lt.Scene();
      scene.add(new lt.HemisphereLight(0xffe6cc, 0x2a1a10, 1.7));
      const key1 = new lt.DirectionalLight(0xffc48a, 2.6);
      key1.position.set(2.5, 3.5, 3.5);
      const rim = new lt.DirectionalLight(0x9fc4ff, 1.6);
      rim.position.set(-3, 2.5, -3);
      scene.add(key1, rim);
      const holder = new lt.Group();
      // Cùng tỉ lệ như đồng đội trong co-op (B7-lan-coop: model nữ được phóng 1.312).
      if (key === "raven") model.root.scale.setScalar(1.312);
      holder.add(model.root);
      scene.add(holder);
      const state = { move: "Rifle Idle", speed: 0, yaw: Math.PI, pitch: 0, aim: false, reload: -1, shot: 0, dead: false };
      model.update(0, state);
      model.root.updateMatrixWorld(true);
      // Hai model đều đứng trên y = 0 và cao ~1.75 m; dùng khung cố định cho ổn định.
      const size = new lt.Vector3(.9, 2.15, .5);
      const camera = new lt.PerspectiveCamera(28, 1, .05, 60);
      const resize = () => {
        const w = canvas.clientWidth || 240, h = canvas.clientHeight || 260;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const fov = lt.MathUtils.degToRad(camera.fov);
        const dist = Math.max(size.y * .52 / Math.tan(fov / 2), size.x * .7 / (Math.tan(fov / 2) * camera.aspect)) + size.z;
        camera.position.set(0, size.y * .6, dist);
        camera.lookAt(0, size.y * .52, 0);
        camera.updateProjectionMatrix();
      };
      resize();
      canvas.classList.add("ready");
      let last = performance.now();
      const tick = now => {
        if (stopped || !renderer) return;
        const dt = Math.min(.05, (now - last) / 1000);
        last = now;
        state.yaw = Math.PI + now / 1000 * .55; // xoay tròn để thấy cả súng
        model.update(dt, state);
        const ratio = renderer.getPixelRatio();
        if (canvas.width !== Math.round((canvas.clientWidth || 240) * ratio) ||
            canvas.height !== Math.round((canvas.clientHeight || 260) * ratio)) resize();
        renderer.render(scene, camera);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    })().catch(error => {
      console.warn("[Ashfall] character preview unavailable", error);
      canvas.classList.add("failed");
    });
    return stop;
  }

  // Luồng trước khi tải game: Menu bắt đầu → Chọn chế độ → Chọn nhân vật.
  function chooseAshfallCharacter(boot) {
    const panel = document.createElement("section");
    panel.className = "af-pick";
    panel.dataset.screen = "hero";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Choose your operator");
    const entries = Object.entries(ashfallCharacters);
    panel.innerHTML = `
      <header class="af-pick-h"><h1>Choose your operator</h1></header>
      <div class="af-pick-list" role="radiogroup">${entries.map(([key, character], index) => {
        const card = ashfallCharacterCards[key];
        return `
        <button type="button" class="af-pick-card" data-hero="${index}" role="radio" aria-checked="false" data-focus>
          <span class="af-pick-n">${index + 1}</span>
          <span class="af-pick-stage"><canvas data-preview="${key}" aria-hidden="true"></canvas><i>${L("Đang tải model…", "Loading model…")}</i></span>
          <span class="af-pick-role">${pickL(card.role)}</span>
          <strong class="af-pick-name">${character.name}</strong>
          <span class="af-pick-gun">${trText(character.weapon.name)}</span>
          <span class="af-pick-blurb">${pickL(card.blurb)}</span>
          <span class="af-pick-stats">${card.stats.map(([label, value]) =>
            `<span><em>${pickL(label)}</em><i style="--v:${Math.round(value * 100)}%"></i></span>`).join("")}</span>
          <span class="af-pick-skill"><kbd>Q</kbd> ${pickL(card.skill)}</span>
          <span class="af-pick-go">${L("Chọn", "Pick")} ${character.name}</span>
        </button>`;
      }).join("")}</div>
      <footer class="af-pick-f"><button type="button" class="af-back" data-act="back" data-focus>← ${L("Quay lại", "Back")}</button>
        <p class="af-pick-hint"><kbd>1</kbd><kbd>2</kbd> / <kbd>←</kbd><kbd>→</kbd> ${L("để chọn", "to choose")} · <kbd>Enter</kbd> ${L("xác nhận", "confirm")} · <kbd>Esc</kbd> ${L("quay lại", "back")}</p></footer>`;
    const items = [...panel.querySelectorAll("[data-focus]")];
    const cards = items.filter(item => item.hasAttribute("data-hero"));
    return new Promise(resolve => {
      function finish(index) {
        const character = entries[index]?.[1] ?? null;
        if (character) {
          try { localStorage.setItem("ashfall.character", characterKey(character)); } catch {}
        }
        for (const stop of stopPreviews) stop();
        removeEventListener("keydown", onKey, true);
        panel.remove();
        resolve(character);
      }
      function onKey(event) {
        const current = Math.max(0, items.indexOf(document.activeElement));
        if (event.code === "Digit1" || event.code === "Numpad1") finish(0);
        else if (event.code === "Digit2" || event.code === "Numpad2") finish(1);
        else if (event.code === "Escape" || event.code === "Backspace") {
          event.stopImmediatePropagation();
          finish();
        } else if (["ArrowRight", "ArrowDown"].includes(event.code)) {
          items[(current + 1) % items.length]?.focus();
        } else if (["ArrowLeft", "ArrowUp"].includes(event.code)) {
          items[(current + items.length - 1) % items.length]?.focus();
        } else return;
        event.preventDefault();
      }
      for (const [index, card] of cards.entries()) {
        card.onclick = () => finish(index);
        card.onfocus = () => {
          for (const other of cards) other.setAttribute("aria-checked", String(other === card));
        };
      }
      panel.querySelector('[data-act="back"]').onclick = () => finish();
      boot.classList.add("picking");
      boot.append(panel);
      const stopPreviews = [...panel.querySelectorAll("canvas[data-preview]")]
        .map(canvas => mountCharacterPreview(canvas, canvas.dataset.preview));
      addEventListener("keydown", onKey, true);
      cards[0].focus({ preventScroll: true });
    }).finally(() => boot.classList.remove("picking"));
  }

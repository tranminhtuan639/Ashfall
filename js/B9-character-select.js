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
      blurb: ["Lì đòn, hỏa lực nặng. Triệu hồi hai Ankylo gỗ chiến đấu cùng bạn.",
        "Tough with heavy firepower. Summons two wooden Ankylos to fight beside you."],
      skill: ["Triệu hồi Ankylo gỗ", "Summon wooden Ankylos"],
      stats: [[["Tốc độ", "Speed"], 0.66], [["Sinh lực", "Health"], 0.8], [["Đồng minh", "Allies"], 0.9]],
      model: () => createTripleTCoopAvatar(),
    },
  };
  const pickL = pair => L(pair[0], pair[1]);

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
  function chooseAshfallCharacter(params, benchmark, boot) {
    if (benchmark || params.show || params.shot || params.autostart) {
      return Promise.resolve(null);
    }
    const panel = document.createElement("section");
    panel.className = "af-pick";
    panel.setAttribute("role", "dialog");
    const entries = Object.entries(ashfallCharacters);
    let screen = Object.hasOwn(params, "lan") ? "hero" : "start";
    let mode = params.lan === "1" ? "coop" : "solo", stopPreviews = [];
    const clearPreviews = () => { for (const stop of stopPreviews) stop(); stopPreviews = []; };

    return new Promise(resolve => {
      function finish(index) {
        clearPreviews();
        removeEventListener("keydown", onKey, true);
        params.lan = mode === "coop" ? "1" : "0";
        panel.classList.add("out");
        setTimeout(() => panel.remove(), 260);
        resolve(entries[index][1]);
      }
      function go(next) {
        clearPreviews();
        screen = next;
        render();
      }
      function focusables() { return [...panel.querySelectorAll("[data-focus]")]; }
      function render() {
        panel.dataset.screen = screen;
        panel.setAttribute("aria-label", screen === "start" ? "Ashfall" : screen === "mode"
          ? L("Chọn chế độ chơi", "Choose a mode") : L("Chọn chiến binh", "Choose your operator"));
        if (screen === "start") {
          panel.innerHTML = `
            <div class="af-start">
              <span class="af-pick-k">${L("Đấu trường tro tàn", "Arena of ash")}</span>
              <p class="af-start-brief">${L("Bảo vệ xe vận tải. Sống sót qua bốn màn. Hạ gục Spinosaurus Đầu Đàn.",
                "Defend the transport. Survive four stages. Take down the Apex Spinosaurus.")}</p>
              <button class="af-start-go" type="button" data-act="start" data-focus><span>${L("Bắt đầu", "Start")}</span><kbd>Enter</kbd></button>
              <div class="af-lang" role="group" aria-label="${L("Ngôn ngữ", "Language")}">
                <span>${L("Ngôn ngữ", "Language")}</span>
                <button type="button" data-lang="vi" aria-pressed="${ASHFALL_LANG === "vi"}" data-focus>Tiếng Việt</button>
                <button type="button" data-lang="en" aria-pressed="${ASHFALL_LANG === "en"}" data-focus>English</button>
              </div>
              <p class="af-lang-note">${L("Tiếng Việt: phụ đề tiếng Việt, không lồng tiếng.", "English: English voice-over and subtitles.")}</p>
            </div>`;
        } else if (screen === "mode") {
          const modes = [
            ["solo", L("Chơi đơn", "Solo"), L("Chiến dịch 4 màn. Một mình bảo vệ xe vận tải trước bầy khủng long cơ giới.",
              "Four-stage campaign. Defend the transport alone against the mecha dinosaurs."), L("1 người chơi", "1 player")],
            ["coop", L("Co-op LAN", "LAN Co-op"), L("Hai người cùng chiến dịch. Một người tạo phòng, người kia nhập mã 6 số.",
              "Two players, one campaign. One hosts a room, the other enters the 6-digit code."), L("2 người chơi · cần máy chủ co-op", "2 players · needs the co-op server")],
          ];
          panel.innerHTML = `
            <header class="af-pick-h"><span class="af-pick-k">${L("Bước 1 / 2", "Step 1 / 2")}</span>
              <h1>${L("Chọn chế độ chơi", "Choose a mode")}</h1></header>
            <div class="af-mode-list">${modes.map(([id, name, text, meta], i) => `
              <button type="button" class="af-mode" data-mode="${id}" data-focus aria-pressed="${mode === id}">
                <span class="af-pick-n">${i + 1}</span>
                <strong>${name}</strong><span class="af-mode-text">${text}</span><em>${meta}</em>
              </button>`).join("")}</div>
            <footer class="af-pick-f"><button type="button" class="af-back" data-act="back" data-focus>← ${L("Quay lại", "Back")}</button>
              <p class="af-pick-hint"><kbd>1</kbd><kbd>2</kbd> ${L("để chọn", "to choose")} · <kbd>Esc</kbd> ${L("quay lại", "back")}</p></footer>`;
        } else {
          panel.innerHTML = `
            <header class="af-pick-h"><span class="af-pick-k">${L("Bước 2 / 2", "Step 2 / 2")} · ${mode === "coop" ? L("Co-op LAN", "LAN Co-op") : L("Chơi đơn", "Solo")}</span>
              <h1>${L("Chọn chiến binh", "Choose your operator")}</h1></header>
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
          for (const canvas of panel.querySelectorAll("canvas[data-preview]")) {
            stopPreviews.push(mountCharacterPreview(canvas, canvas.dataset.preview));
          }
          for (const card of panel.querySelectorAll(".af-pick-card")) {
            card.addEventListener("focus", () => {
              for (const other of panel.querySelectorAll(".af-pick-card")) other.setAttribute("aria-checked", String(other === card));
            });
          }
        }
        const first = screen === "mode" ? panel.querySelector(`[data-mode="${mode}"]`) : focusables()[0];
        first?.focus({ preventScroll: true });
      }
      panel.addEventListener("click", event => {
        const button = event.target.closest("button");
        if (!button) return;
        if (button.dataset.act === "start") go("mode");
        else if (button.dataset.act === "back") go(screen === "hero" ? "mode" : "start");
        else if (button.dataset.lang) {
          if (button.dataset.lang === ASHFALL_LANG) return;
          if (button.dataset.lang === "en") setAshfallLang("en");
          else { setAshfallLang("vi", true); return; }
          render();
        } else if (button.dataset.mode) { mode = button.dataset.mode; go("hero"); }
        else if (button.dataset.hero) finish(+button.dataset.hero);
      });
      function onKey(event) {
        const items = focusables();
        const current = Math.max(0, items.indexOf(document.activeElement));
        const pick = n => {
          if (screen === "mode") { mode = n === 0 ? "solo" : "coop"; go("hero"); }
          else if (screen === "hero") finish(n);
        };
        if (event.code === "Digit1" || event.code === "Numpad1") pick(0);
        else if (event.code === "Digit2" || event.code === "Numpad2") pick(1);
        else if (event.code === "Escape" || event.code === "Backspace") { if (screen !== "start") go(screen === "hero" ? "mode" : "start"); }
        else if (event.code === "Enter" && screen === "start" && !document.activeElement?.dataset.lang) go("mode");
        else if (["ArrowRight", "ArrowDown"].includes(event.code)) items[(current + 1) % items.length]?.focus();
        else if (["ArrowLeft", "ArrowUp"].includes(event.code)) items[(current + items.length - 1) % items.length]?.focus();
        else return;
        event.preventDefault();
      }
      boot.classList.add("picking");
      boot.append(panel);
      addEventListener("keydown", onKey, true);
      render();
    }).finally(() => boot.classList.remove("picking"));
  }

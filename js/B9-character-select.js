  const ashfallCharacters = Object.freeze({
    raven: Object.freeze({ name: "Raven", weapon: ashfallM416, sprintSpeed: 7.5 }),
    operator: Object.freeze({ name: "Triple-T", woodenHands: true, weapon: ashfallAK47Gold, sprintSpeed: 6.4 }),
  });

  // UPDATE_V2: thông tin hiển thị trên thẻ chọn nhân vật (không ảnh hưởng gameplay).
  const ashfallCharacterCards = {
    raven: {
      role: "Xạ thủ băng giá",
      blurb: "Nhanh nhẹn, cơ động. Đặt súng máy băng làm chậm và kìm chân kẻ địch.",
      skill: "Súng máy băng",
      stats: [["Tốc độ", 0.9], ["Sinh lực", 0.62], ["Khống chế", 0.85]],
    },
    operator: {
      role: "Chiến binh gỗ",
      blurb: "Lì đòn, hỏa lực nặng. Triệu hồi hai Ankylo gỗ chiến đấu cùng bạn.",
      skill: "Triệu hồi Ankylo gỗ",
      stats: [["Tốc độ", 0.66], ["Sinh lực", 0.8], ["Đồng minh", 0.9]],
    },
  };

  function chooseAshfallCharacter(params, benchmark, boot) {
    if (benchmark || params.show || params.shot || params.autostart) {
      return Promise.resolve(null);
    }

    const panel = document.createElement("section");
    panel.className = "af-pick";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-labelledby", "ashfall-character-heading");
    panel.innerHTML = `
      <header class="af-pick-h">
        <span class="af-pick-k">Chuẩn bị xuất kích</span>
        <h1 id="ashfall-character-heading">Chọn chiến binh</h1>
      </header>
      <div class="af-pick-list" role="radiogroup" aria-label="Danh sách chiến binh"></div>
      <p class="af-pick-hint"><kbd>1</kbd><kbd>2</kbd> hoặc <kbd>←</kbd><kbd>→</kbd> để chọn · <kbd>Enter</kbd> để xác nhận</p>`;
    const list = panel.querySelector(".af-pick-list");

    return new Promise(resolve => {
      const entries = Object.entries(ashfallCharacters);
      const buttons = [];
      let done = false;
      function pick(index) {
        if (done) return;
        done = true;
        removeEventListener("keydown", onKey, true);
        panel.classList.add("out");
        setTimeout(() => panel.remove(), 260);
        resolve(entries[index][1]);
      }
      function onKey(event) {
        const current = Math.max(0, buttons.indexOf(document.activeElement));
        if (event.code === "Digit1" || event.code === "Numpad1") pick(0);
        else if (event.code === "Digit2" || event.code === "Numpad2") pick(1);
        else if (event.code === "ArrowRight" || event.code === "ArrowDown") buttons[(current + 1) % buttons.length].focus();
        else if (event.code === "ArrowLeft" || event.code === "ArrowUp") buttons[(current + buttons.length - 1) % buttons.length].focus();
        else return;
        event.preventDefault();
      }
      entries.forEach(([key, character], index) => {
        const card = ashfallCharacterCards[key] || { role: "", blurb: "", skill: "", stats: [] };
        const button = document.createElement("button");
        button.type = "button";
        button.className = "af-pick-card";
        button.dataset.hero = key;
        button.setAttribute("role", "radio");
        button.setAttribute("aria-checked", "false");
        button.innerHTML = `
          <span class="af-pick-n">${index + 1}</span>
          <span class="af-pick-role">${card.role}</span>
          <strong class="af-pick-name">${character.name}</strong>
          <span class="af-pick-gun">${character.weapon.name}</span>
          <span class="af-pick-blurb">${card.blurb}</span>
          <span class="af-pick-stats">${card.stats.map(([label, value]) =>
            `<span><em>${label}</em><i style="--v:${Math.round(value * 100)}%"></i></span>`).join("")}</span>
          <span class="af-pick-skill"><kbd>Q</kbd> ${card.skill}</span>
          <span class="af-pick-go">Chọn ${character.name}</span>`;
        button.addEventListener("focus", () => {
          for (const other of buttons) other.setAttribute("aria-checked", String(other === button));
        });
        button.addEventListener("click", () => pick(index));
        buttons.push(button);
        list.append(button);
      });
      boot.classList.add("picking");
      boot.append(panel);
      addEventListener("keydown", onKey, true);
      buttons[0].focus();
    }).finally(() => boot.classList.remove("picking"));
  }

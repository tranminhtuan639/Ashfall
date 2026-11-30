  const ashfallCharacters = Object.freeze({
    raven: Object.freeze({ name: "Raven", weapon: ashfallM416, sprintSpeed: 7.5 }),
    operator: Object.freeze({ name: "Triple-T", woodenHands: true, weapon: ashfallAK47Gold, sprintSpeed: 6.4 }),
  });

  // The stat bars describe each character without changing gameplay.
  const ashfallCharacterCards = {
    raven: {
      role: "Frost Marksman",
      blurb: "Fast and mobile. Deploy an ice sentry to slow enemies and hold them back.",
      skill: "Ice Sentry",
      stats: [["Speed", 0.9], ["Health", 0.62], ["Control", 0.85]],
    },
    operator: {
      role: "Woodland Warrior",
      blurb: "Tough and heavily armed. Summon two wooden Ankylos to fight alongside you.",
      skill: "Summon Wooden Ankylos",
      stats: [["Speed", 0.66], ["Health", 0.8], ["Allies", 0.9]],
    },
  };

  function chooseAshfallMode(boot, showModes = false) {
    const panel = document.createElement("section");
    panel.className = "af-pick";
    panel.innerHTML = `
      <header class="af-pick-h"><h1>Ashfall</h1></header>
      <button class="btn primary" type="button" data-deploy>Deploy</button>
      <div data-modes hidden>
        <div class="af-pick-list">
          <button class="af-pick-card" type="button" data-mode="solo"><strong>Solo</strong></button>
          <button class="af-pick-card" type="button" data-mode="coop"><strong>Co-op</strong></button>
        </div>
        <button class="btn" type="button" data-back>Back</button>
      </div>`;
    const deploy = panel.querySelector("[data-deploy]");
    const modes = panel.querySelector("[data-modes]");
    const buttons = [...panel.querySelectorAll("[data-mode]")];
    return new Promise(resolve => {
      deploy.onclick = () => {
        deploy.hidden = true;
        modes.hidden = false;
        buttons[0].focus();
      };
      panel.querySelector("[data-back]").onclick = () => {
        modes.hidden = true;
        deploy.hidden = false;
        deploy.focus();
      };
      for (const button of buttons) button.onclick = () => resolve(button.dataset.mode);
      boot.classList.add("picking");
      boot.append(panel);
      if (showModes) deploy.click();
      else deploy.focus();
    }).finally(() => {
      panel.remove();
      boot.classList.remove("picking");
    });
  }

  function chooseAshfallCharacter(params, benchmark, boot, canGoBack = false) {
    if (benchmark || params.show || params.shot || params.autostart) {
      return Promise.resolve(null);
    }

    const panel = document.createElement("section");
    panel.className = "af-pick";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-labelledby", "ashfall-character-heading");
    panel.innerHTML = `
      <header class="af-pick-h">
        <span class="af-pick-k">Prepare to Deploy</span>
        <h1 id="ashfall-character-heading">Choose Your Operative</h1>
      </header>
      <div class="af-pick-list" role="radiogroup" aria-label="Operatives"></div>
      <p class="af-pick-hint"><kbd>1</kbd><kbd>2</kbd> or <kbd>&larr;</kbd><kbd>&rarr;</kbd> to select · <kbd>Enter</kbd> to confirm</p>
      ${canGoBack ? '<button class="btn" type="button" data-back>Back</button>' : ''}`;
    const list = panel.querySelector(".af-pick-list");

    return new Promise(resolve => {
      const entries = Object.entries(ashfallCharacters);
      const buttons = [];
      let done = false;
      function pick(index) {
        if (done) return;
        done = true;
        removeEventListener("keydown", onKey, true);
        if (index === null) panel.remove();
        else {
          panel.classList.add("out");
          setTimeout(() => panel.remove(), 260);
        }
        resolve(index === null ? null : entries[index][1]);
      }
      function onKey(event) {
        const current = Math.max(0, buttons.indexOf(document.activeElement));
        if (event.code === "Escape" && canGoBack) pick(null);
        else if (event.code === "Digit1" || event.code === "Numpad1") pick(0);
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
          <span class="af-pick-go">Choose ${character.name}</span>`;
        button.addEventListener("focus", () => {
          for (const other of buttons) other.setAttribute("aria-checked", String(other === button));
        });
        button.addEventListener("click", () => pick(index));
        buttons.push(button);
        list.append(button);
      });
      panel.querySelector("[data-back]")?.addEventListener("click", () => pick(null));
      boot.classList.add("picking");
      boot.append(panel);
      addEventListener("keydown", onKey, true);
      buttons[0].focus();
    }).finally(() => boot.classList.remove("picking"));
  }

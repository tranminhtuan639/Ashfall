  // UPDATE_V2 · Ngôn ngữ: "vi" (mặc định, phụ đề tiếng Việt, không lồng tiếng)
  // hoặc "en" (chữ tiếng Anh + giọng nói tiếng Anh gốc). Lưu trong localStorage.
  const ASHFALL_LANG_KEY = "ashfall.lang";
  let ASHFALL_LANG = (() => {
    try {
      const saved = localStorage.getItem(ASHFALL_LANG_KEY);
      if (saved === "en" || saved === "vi") return saved;
    } catch {}
    return "vi";
  })();
  // Tiếng Việt: không lồng tiếng, chỉ phụ đề. Tiếng Anh: phát giọng gốc kèm phụ đề.
  let ASHFALL_NO_VOICE = ASHFALL_LANG !== "en";
  const L = (vi, en) => (ASHFALL_LANG === "en" ? en : vi);

  // Thời gian giữ phụ đề trên màn hình (giây) theo độ dài câu, đủ để đọc thoải mái.
  function subtitleSeconds(text) {
    return Math.min(9, Math.max(3.2, 1.4 + String(text || "").length / 16));
  }

  const ASHFALL_COMPASS = {
    vi: { 0: "B", 45: "ĐB", 90: "Đ", 135: "ĐN", 180: "N", 225: "TN", 270: "T", 315: "TB" },
    en: { 0: "N", 45: "NE", 90: "E", 135: "SE", 180: "S", 225: "SW", 270: "W", 315: "NW" },
  };
  const compassLabel = deg => ASHFALL_COMPASS[ASHFALL_LANG][deg];

  // Từ điển Việt → Anh cho toàn bộ chữ hiển thị (khớp nguyên câu, đã bỏ khoảng trắng hai đầu).
  const ASHFALL_EN = {
    // điều khiển
    "Di chuyển": "Move", "Nhìn": "Look", "Chuột": "Mouse", "Bắn": "Fire", "Chuột trái": "Left button",
    "Ngắm": "Aim", "Chuột phải": "Right button", "Nạp đạn": "Reload", "Nhảy": "Jump", "Chạy nhanh": "Sprint",
    "Ngồi": "Crouch", "hoặc": "or", "Cận chiến": "Melee", "Đặt súng máy": "Deploy sentry",
    "Kỹ năng nhân vật": "Character skill", "Tiếp đạn tại thùng đạn": "Resupply at an ammo crate",
    "Rút lui tại xe vận tải khi đã dọn sạch": "Extract at the transport when cleared", "Tạm dừng": "Pause", "Đã tạm dừng": "Paused",
    "Ngón cái trái, bất kỳ đâu": "Left thumb, anywhere", "Kéo nửa màn hình phải": "Drag the right side",
    "Giữ BẮN, kéo để bám mục tiêu": "Hold FIRE, drag to track", "Chạm NGẮM để bật/tắt": "AIM toggles",
    "NẠP": "RLD", "NHẢY": "JUMP", "Đẩy cần hết cỡ về trước": "Push the stick fully forward",
    "Bàn phím": "Keyboard", "Cảm ứng": "Touch", "Tay cầm": "Gamepad",
    "Nếu trình duyệt không khóa được chuột, hãy giữ một nút chuột và kéo để nhìn (trái đồng thời bắn, phải đồng thời ngắm). Phím mũi tên hoặc":
      "If the browser will not capture the mouse, hold a mouse button and drag to look (left also fires, right also aims). Arrow keys or",
    "để xoay,": "turn,", "để bắn.": "fires.",
    "Cần analog di chuyển và nhìn": "Sticks move and look", "RT bắn": "RT fire", "LT ngắm": "LT aim",
    "A nhảy": "A jump", "B ngồi": "B crouch", "X nạp đạn": "X reload", "L3 chạy nhanh": "L3 sprint",
    "Start tạm dừng.": "Start pause.",
    // cài đặt
    "Cài đặt": "Settings", "Điều khiển": "Controls", "Tình báo": "Intel", "Đóng": "Close",
    "Độ khó": "Difficulty", "Dễ": "Easy", "Trung bình": "Medium", "Khó": "Hard",
    "Chất lượng đồ họa": "Graphics quality", "Thấp": "Low", "Vừa": "Medium", "Cao": "High", "Siêu": "Ultra",
    "Độ nhạy chuột": "Mouse sensitivity", "Đảo trục Y": "Invert Y", "Âm lượng tổng": "Master volume",
    "Góc nhìn (FOV)": "Field of view", "Hiển thị": "Display", "Ngôn ngữ": "Language",
    "Bật": "On", "Tắt": "Off", "Bật toàn màn hình": "Enter fullscreen", "Thoát toàn màn hình": "Exit fullscreen",
    "Không hỗ trợ toàn màn hình ở đây": "Fullscreen is not available here",
    "Áp dụng khi bắt đầu trận": "Applies when a run starts",
    "Thay đổi áp dụng ngay; bóng đổ và phản chiếu có thể mất vài giây để dựng lại.":
      "Quality changes apply at once; shadows and reflections may take a moment to rebuild.",
    "Đổi ngôn ngữ sẽ tải lại trang và đưa bạn về màn hình bắt đầu.":
      "Changing the language reloads the page and returns you to the start screen.",
    // menu, thẻ
    "Vào trận": "Deploy", "Bật âm thanh": "Enable audio", "Chiến binh": "Operator", "Đổi": "Change",
    "Dựa trên": "Based on", "của Felix Rieseberg": "by Felix Rieseberg", "Đấu trường tro tàn": "Arena of ash",
    "Bảo vệ xe vận tải. Sống sót qua bốn màn. Hạ gục Spinosaurus Đầu Đàn.":
      "Defend the transport. Survive four stages. Take down the Apex Spinosaurus.",
    "Lộ trình chiến dịch": "Campaign route", "Bầy Raptor": "Raptor swarm", "Ankylo cơ giới": "Mecha Ankylos",
    "Hỏa ngục Giga": "Giga inferno", "Spinosaurus Đầu Đàn": "Apex Spinosaurus",
    "Chiến dịch đang tạm hoãn": "Operation on hold", "Tiếp tục": "Resume", "Chơi lại chiến dịch": "Restart campaign",
    "Nhiệm vụ thất bại": "Mission failed", "Mất tín hiệu": "Signal lost", "Thời gian sống sót": "Time survived",
    "Thử lại": "Retry", "Tổng kết chiến dịch": "Campaign debrief", "Hoàn thành thử thách!": "Challenge Complete!",
    "Xếp hạng": "Rating", "Thời gian": "Time", "Độ chính xác": "Accuracy", "Cỗ máy đã hạ": "Machines destroyed",
    "Số lần thử lại": "Retries", "Chơi lại": "Play again",
    "Lộn xộn": "Messy", "Ồn ào": "Loud", "Vững vàng": "Steady", "Gọn gàng": "Clean", "Sắc bén": "Sharp", "Hoàn hảo": "Surgical",
    "Đấu trường Ashfall": "Ashfall Arena", "Bảo vệ xe vận tải": "Secure the transport",
    // tình báo
    "Raptor khổng lồ": "Large Raptor", "Giganotosaurus tím": "Purple Giganotosaurus", "Giga tím tay sai": "Purple Giga Minion",
    "Raptor nhỏ lao thẳng vào xe vận tải. Chúng là kẻ địch duy nhất gây sát thương cho xe. Chặn chúng trước khi chúng phát nổ.":
      "Small Raptors rush the transport. Raptors are the only enemies that can damage it. Intercept them before they detonate.",
    "Kẻ săn mồi cỡ lớn truy đuổi bạn và cố tóm bạn trong vụ nổ. Lùi lại khi nó bắt đầu lao tới.":
      "The oversized hunter pursues you and tries to catch you in its blast. Back away when it starts charging.",
    "Mục tiêu ưu tiên. Súng máy trên lưng bắn loạt rất chuẩn, con lớn khi bị hạ sẽ tách thành các Ankylo nhỏ hơn.":
      "Priority target. Its dorsal machine gun fires accurate bursts, and larger units split into smaller Ankylo when destroyed.",
    "Phun lửa ở tầm xa và cắn nếu bạn đến quá gần.": "Breathes fire at long range and bites if you get too close.",
    "To gấp đôi Giga thường, nhiều máu hơn, vẫn phun lửa tầm xa và cắn tầm gần.":
      "Twice the size of a standard Giga, with more health and the same long-range fire and close-range bite.",
    "To bằng Giga thường nhưng nhiều máu hơn. Spino có thể gọi thêm một cặp khi nó còn sống.":
      "As large as a standard Giga, with more health. Spino can summon another pair while it is alive.",
    "Mục tiêu cuối của chiến dịch. Nó gầm để gọi Giga tím tay sai, phun lửa và bắn tia sét tích năng. Dọn sạch viện binh trước khi rút lui.":
      "The campaign's final target. It summons Purple Giga Minions with its roar, breathes fire and fires a charged lightning beam. Clear its reinforcements before extracting.",
    // HUD
    "Xe vận tải": "Transport", "Nhiệm vụ": "Objective", "Trạm": "Relays", "Sinh lực": "Vitals",
    "Chỉ huy": "Handler", "Bộ đàm": "Radio", "Điểm yếu": "Weak point", "Đã hạ": "Destroyed", "CỖ MÁY": "MACHINE",
    "Đang nạp đạn": "Reloading", "Hết đạn": "Empty", "Sắp hết đạn": "Low ammo", "R — Nạp đạn": "R — Reload",
    "M416 Băng": "M416 Ice", "AK-47 Vàng": "AK-47 Gold",
    "Tiến vào đấu trường": "Enter the arena", "Bấm Tiếp tục để khóa lại chuột.": "Resume recaptures the mouse.",
    "Xe vận tải đã bị phá hủy": "The transport was destroyed",
    "Đang dùng điều khiển cảm ứng": "Touch controls active",
    "Không khóa được chuột — di chuột để nhìn, để chuột ở mép màn hình để xoay tiếp · bấm để bắn · phím mũi tên hoặc IJKL cũng xoay được":
      "Mouse capture unavailable — move the mouse to look, rest it at a screen edge to keep turning · click fires · arrows or IJKL also turn",
    "Đã khóa chuột — nhấn Esc để thả": "Mouse captured — Esc releases it",
    "Bấm vào màn hình để khóa chuột": "Click the view to capture the mouse",
    "Đã tiếp đầy đạn dự trữ": "Reserve ammo refilled", "Đạn đã đầy": "Ammo full", "Tiếp đạn": "Resupply ammo",
    "Không thể đặt súng máy ở đây": "Cannot deploy a sentry here",
    "Không thể đặt súng máy băng ở đây": "Cannot deploy an ice sentry here",
    "Hãy đứng trên nền vững để triệu hồi": "Stand on solid ground to deploy",
    "Không tải được Ankylo gỗ": "Could not load the wooden Ankylos", "Đang tải Ankylo gỗ...": "Loading wooden Ankylos...",
    "Ankylo gỗ của bạn vẫn đang chiến đấu": "Your wooden Ankylos are still fighting",
    "Không thể triệu hồi ở đây": "Cannot deploy here",
    "Không đủ chỗ trống để triệu hồi cả hai Ankylo gỗ": "Not enough clear space to deploy both wooden Ankylos",
    "[2] Rút lui": "[2] Extract", "Lên xe vận tải. Nhấn [2] để rút lui.": "Board the transport. Press [2] to extract.",
    // mục tiêu
    "Tiêu diệt mọi mối đe dọa. Bảo vệ xe vận tải bị hỏng": "Eliminate all threats. Secure the downed transport",
    "Bạn là mục tiêu. Phá nát lũ Ankylo cơ giới hoặc bỏ mạng.": "You are the objective. Scrap those mecha ankylos or die trying.",
    "Sống sót qua biển lửa. Dập tắt lũ Giganotosaurus rực cháy hoặc hóa thành tro": "Survive the inferno. Extinguish the blazing Giganotosauruses or become ash",
    "Biển lửa chưa tắt. Hạ gục cả hai Giga cơ giới khổng lồ!": "The inferno isn't over. Shut down both giant Mecha-Gigas!",
    "Sao lại ra nông nỗi này?": "How Did We Get Here?",
    // lời thoại radio (khớp giọng tiếng Anh gốc)
    "Binh nhì, Chỉ huy đây. Tiến vào đấu trường và bảo vệ xe vận tải.": "Private, this is Handler. Move into the arena and secure the transport.",
    "Chạy đi binh nhì, CHẠY NGAY ĐI!": "Run for your life, private, RUN FOR IT!",
    "Đừng đứng đực ra đó, binh nhì! Nhấn [1] để đặt súng máy!": "Don't just stand there, Private! Slam [1] to deploy a sentry gun!",
    "Phát hiện địch! Ankylo cơ giới đang tới! Coi chừng tháp súng trên lưng chúng!": "Contact! Mecha ankylos inbound! Watch out for those dorsal turrets!",
    "Thấy không?! Hai con Giga phun lửa khổng lồ! Thoát khỏi gọng kìm trước khi bị nướng chín!": "Are you seeing this?! Two massive fire-breathing Gigas! Break out of that pincer before they roast you!",
    "Tiếng gầm gì thế?! Chết tiệt—hai con Giga cơ giới khổng lồ, một tím, một sét vàng! Chúng to gấp đôi mấy con kia!": "What is that roar?! Oh hell—two giant Mecha-Gigas, one purple and one yellow lightning! They're twice the size of the others!",
    "Tất cả cùng lúc à?! Sao lại ra nông nỗi này chứ?": "All of them at once?! How did we get here, huh?",
    "Đến lúc rồi, binh nhì—con đầu đàn của tất cả! Hạ con Spinosaurus đó là ta được về nhà!": "This is it, Private—the alpha of them all! Bring down that Spinosaurus and we go home!",
    "Tiếng gầm đó vừa gọi ra một Giga tím VÀ một Giga vàng à?! Dồn hỏa lực vào Spino trước khi bị áp đảo!": "Did that roar just summon a purple AND a yellow Giga?! Focus the Spino before they overwhelm you!",
    "Nó còn dưới nửa máu và đang gọi viện binh! Hai Giga vừa xuất hiện ở cánh Tây và Đông—coi chừng hai bên, binh nhì!": "It's below half health and calling for backup! Two Gigas just spawned on the West and East flanks—watch your sides, Private!",
    "Cái gì?! Tình báo đâu có nói vụ này! Kệ lũ Giga—tập trung vào Spinosaurus Đầu Đàn!": "What?! That wasn't in our intel! Ignore the Gigas—focus on the Apex Spinosaurus!",
    "Cái quái—?! Nó làm lại được nữa à?!": "What the—?! It can do that again?!",
    "Mục tiêu đã bị tiêu diệt! Làm tốt lắm, binh nhì. Quay về xe và nhấn [2] để rút lui!": "Target neutralized! Outstanding work, Private. Head back to the rig and press [2] to extract!",
    // màn tải
    "Đang tải Ashfall": "Loading Ashfall", "Khởi động bộ dựng hình": "Waking the renderer",
    "Chuẩn bị vật liệu đấu trường": "Preparing arena materials", "Đang tải đấu trường": "Loading the arena",
    "Đang dựng đấu trường": "Preparing the arena", "Đang tải địa hình": "Loading terrain",
    "Đang tải đạn vạch và khói": "Loading tracers and smoke", "Kiểm tra súng": "Checking the rifle",
    "Chuẩn bị điều khiển": "Preparing controls", "Chờ bình minh": "Waiting for first light", "Sẵn sàng": "Ready",
    // co-op LAN
    "Co-op LAN": "LAN Co-op", "Chiến dịch 4 màn": "Four-stage campaign",
    "Cùng nhau bảo vệ xe vận tải và rút lui": "Defend the transport and extract together",
    "Độ khó (chủ phòng)": "Host difficulty",
    "Bấm để ngắm. [1] Đặt súng máy đội. [Q] Kỹ năng. [E] Tiếp đạn tại thùng đạn.": "Click to aim. [1] Deploy a team sentry. [Q] Skill. [E] Resupply at an ammo crate.",
    "Tạo phòng": "Host", "Vào phòng": "Join", "Mã phòng": "Room code", "Vào": "Join room", "Quay lại": "Back", "Rời phòng": "Leave room",
    "Hãy chạy game bằng ashfall_coop_server.py.": "Start the game using ashfall_coop_server.py.",
    "Chủ phòng không phản hồi.": "The host is not responding.",
    "Phiên co-op đã kết thúc. Hãy tạo phòng mới.": "This co-op session has ended. Create a new room.",
    "Kết nối relay quá thời gian. Kiểm tra chủ phòng rồi tạo phòng mới.": "Relay connection timed out. Check the host and create a new room.",
    "Đang kết nối lại relay...": "Reconnecting to the relay...", "Nhập mã phòng gồm 6 chữ số.": "Enter a six-digit room code.",
    "Bản build này thiếu 9 vị trí Raptor của chiến dịch.": "This build needs the nine campaign Raptor slots.",
    "Đang tạo phòng...": "Creating room...", "Đang vào phòng...": "Joining room...", "Đang chờ đồng đội": "Waiting for a teammate",
    "Đang kết nối...": "Connecting...", "Cả hai người chơi đều đã gục": "Both players are down",
    "Đang kết nối lại relay LAN…": "Reconnecting to the LAN relay…", "Đang chờ đồng đội kết nối lại…": "Waiting for teammate to reconnect…",
    "Đang đồng bộ…": "Synchronizing…", "Cả đội đã rút lui": "Team extracted", "Lên xe vận tải": "Board the transport",
    "Hồi sinh ở màn tiếp theo": "Respawn at the next stage", "CHỦ PHÒNG": "HOST", "KHÁCH": "GUEST",
    "Bản game LAN đã cũ. Tải lại trang bằng Ctrl+F5.": "This LAN build is outdated. Reload the page with Ctrl+F5.",
    "Đang có quá nhiều phòng.": "Too many rooms are open.",
    "Phiên LAN đã kết thúc. Hãy kiểm tra relay rồi tạo phòng mới.": "The LAN session has ended. Check the relay and create a new room.",
    "Phòng đã đóng hoặc mã không đúng.": "The room is closed or the code is wrong.",
    "Phòng đã đủ hai người.": "The room already has two players.", "Phiên chơi không hợp lệ.": "Invalid session.",
    "Gói tin không hợp lệ.": "Invalid packet.",
    // nhãn aria
    "Ashfall — menu chính": "Ashfall — main menu", "Menu chính": "Main menu", "Tổng kết": "Debrief",
    "Cài đặt, điều khiển và tình báo": "Settings, controls and enemy intel",
  };
  const ASHFALL_EN_PATTERNS = [
    [/^Màn (\d+) bắt đầu sau (\d+) giây\.$/, (m, a, b) => `Stage ${a} will start in ${b} ${b === "1" ? "second" : "seconds"}.`],
    [/^Màn (.+)$/, (m, a) => `Stage ${a}`],
    [/^Đợt (.+)$/, (m, a) => `Wave ${a}`],
    [/^Tối đa (\d+) súng máy$/i, (m, a) => `Max ${a} sentries`],
    [/^Máu địch (\d+)%$/i, (m, a) => `Enemy HP ${a}%`],
    [/^Độ khó: (.+)$/, (m, a) => `Difficulty: ${trText(a)}`],
    [/^Chất lượng được chọn tự động cho máy này \((.+)\)\. Hạ xuống nếu game bị giật\.$/,
      (m, a) => `Quality was picked for this device (${trText(a)}). Lower it if the frame rate struggles.`],
    [/^Ankylo gỗ sẵn sàng sau (\d+) giây$/, (m, a) => `Wooden Ankylos ready in ${a}s`],
    [/^Mã phòng: (\d+)$/, (m, a) => `Room code: ${a}`],
    [/^Hồi sinh sau (\d+)s$/, (m, a) => `Respawning in ${a}s`],
    [/^Không thể khởi động game: /, () => "Saltline could not start: "],
  ];

  // Dịch một chuỗi hiển thị sang ngôn ngữ đang chọn (giữ khoảng trắng hai đầu).
  function trText(text) {
    if (ASHFALL_LANG !== "en" || typeof text !== "string" || !text.trim()) return text;
    const lead = text.match(/^\s*/)[0], tail = text.match(/\s*$/)[0];
    const core = text.trim();
    const one = part => {
      if (Object.hasOwn(ASHFALL_EN, part)) return ASHFALL_EN[part];
      for (const [pattern, replace] of ASHFALL_EN_PATTERNS) if (pattern.test(part)) return part.replace(pattern, replace);
      return null;
    };
    let out = one(core);
    if (out === null && core.includes(" · ")) {
      const parts = core.split(" · ").map(part => one(part.trim()));
      if (parts.some(part => part !== null)) out = core.split(" · ").map((part, i) => parts[i] ?? part).join(" · ");
    }
    return out === null ? text : lead + out + tail;
  }

  // Ở chế độ tiếng Anh, dịch mọi chữ được đưa vào giao diện (menu, HUD, co-op, màn tải...).
  function startAshfallTranslator() {
    if (ASHFALL_LANG !== "en" || startAshfallTranslator.on) return;
    startAshfallTranslator.on = true;
    document.documentElement.lang = "en";
    const skip = node => node.parentElement?.closest("style,script,textarea");
    const textNode = node => {
      if (skip(node)) return;
      const next = trText(node.data);
      if (next !== node.data) node.data = next;
    };
    const element = el => {
      for (const name of ["aria-label", "title", "placeholder"]) {
        const value = el.getAttribute?.(name);
        if (value) { const next = trText(value); if (next !== value) el.setAttribute(name, next); }
      }
    };
    const walk = root => {
      if (root.nodeType === 3) return textNode(root);
      if (root.nodeType !== 1 || root.matches("style,script")) return;
      element(root);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        node.nodeType === 3 ? textNode(node) : element(node);
      }
    };
    walk(document.body);
    new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "characterData") textNode(record.target);
        else if (record.type === "attributes") element(record.target);
        else for (const node of record.addedNodes) walk(node);
      }
    }).observe(document.body, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ["aria-label", "title", "placeholder"],
    });
  }

  function setAshfallLang(lang, reload = false) {
    try { localStorage.setItem(ASHFALL_LANG_KEY, lang); } catch {}
    if (reload) { location.reload(); return; }
    ASHFALL_LANG = lang;
    ASHFALL_NO_VOICE = lang !== "en";
    startAshfallTranslator();
  }
  document.documentElement.lang = ASHFALL_LANG;
  startAshfallTranslator();

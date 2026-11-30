(() => {
  var _M = Object.defineProperty;
  var br = (i, e) => {
    for (var t in e) _M(i, t, { get: e[t], enumerable: !0 });
  };
  // UPDATE_V2: game không dùng lồng tiếng; mọi lời thoại hiện bằng phụ đề tiếng Việt.
  const ASHFALL_NO_VOICE = true;
  // Thời gian giữ phụ đề trên màn hình (giây) theo độ dài câu, đủ để đọc thoải mái.
  function subtitleSeconds(text) {
    return Math.min(9, Math.max(3.2, 1.4 + String(text || "").length / 16));
  }

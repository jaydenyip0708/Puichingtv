(function () {
  var KEY = "puiching_login";
  var ENTRY = "puiching_rbs_entry";
  var HOME = "https://puichingtv.top/";

  function session() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || !data.email || !data.expires || Date.now() > data.expires) {
        localStorage.removeItem(KEY);
        return null;
      }
      return data;
    } catch (e) {
      return null;
    }
  }

  function fromHome() {
    try {
      var raw = sessionStorage.getItem(ENTRY);
      if (!raw) return false;
      var data = JSON.parse(raw);
      return !!(data && data.at && Date.now() - data.at < 12 * 60 * 60 * 1000);
    } catch (e) {
      return false;
    }
  }

  function lock() {
    document.documentElement.innerHTML = '<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>請從主頁進入</title></head><body style="margin:0;background:#fff;color:#111;font-family:PingFang HK,Noto Sans TC,Microsoft JhengHei,Arial,sans-serif;display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:24px"><div><h1 style="font-size:22px;margin:0 0 8px">請從 Puiching TV 進入</h1><p style="margin:0;color:#555">紅藍舞台只能由已登入的個人頁進入，不能直接開連結。</p><a href="' + HOME + '" style="display:inline-block;margin-top:16px;background:#111;color:#fff;text-decoration:none;padding:10px 16px;font-weight:700">返回主頁</a></div></body>';
  }

  if (!session() || !fromHome()) lock();
})();

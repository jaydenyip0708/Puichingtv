document.getElementById('root').innerHTML="<div class=\"top\">\n    <h1 id=\"title\">\u7d05\u85cd\u821e\u53f0 Control</h1>\n    <button class=\"ghost\" id=\"backBtn\" style=\"display:none\" onclick=\"backHome()\">\u8fd4\u56de</button>\n  </div>\n  <div class=\"wrap\" id=\"app\"></div>";
var APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxu2W1A1_58kv8gLxZnxdYO44TGg-jZy0W6IL_T2imwcKPN6bZLs4SdPgoi19g1B7JV-g/exec";
    var ROLE_LABEL = { timecode: "Timecode", light: "燈光", spotlight: "Spotlight", sound: "Sound" };
    var ROLE_KEY = { light: "light", spotlight: "spotlight", sound: "sound" };
    var role = "";
    var items = [];
    var index = 0;
    var lastIndex = -1;
    var clock = { running: false, base: 0, startedAt: 0 };
    var serverSkew = 0;
    var deviceToken = sessionStorage.getItem("rbsControlToken");
    if (!deviceToken) {
      deviceToken = "d" + Date.now() + Math.floor(Math.random() * 100000);
      sessionStorage.setItem("rbsControlToken", deviceToken);
    }

    function esc(text) {
      return String(text || "").replace(/[&<>"]/g, function(ch) {
        if (ch === "&") return "&" + "amp;";
        if (ch === "<") return "&" + "lt;";
        if (ch === ">") return "&" + "gt;";
        return "&" + "quot;";
      });
    }
    function beep() {
      try {
        var ctx = new (window.AudioContext || window.webkitAudioContext)();
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.frequency.value = 880;
        o.connect(g); g.connect(ctx.destination);
        g.gain.value = 0.08;
        o.start();
        setTimeout(function() { o.stop(); ctx.close(); }, 160);
      } catch (e) {}
    }
    function parseTime(text) {
      var m = String(text || "").match(/(\d{1,3}):(\d{2})/);
      if (!m) return null;
      return Number(m[1]) * 60 + Number(m[2]);
    }
    function fmt(sec) {
      sec = Math.max(0, Math.floor(sec));
      return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
    }
    function elapsed() {
      var base = Number(clock.base || 0) / 1000;
      if (clock.running && clock.startedAt) base += (Date.now() + serverSkew - Number(clock.startedAt)) / 1000;
      return Math.max(0, base);
    }
    function groupLabel(i) { return "第 " + (i + 1) + " 組"; }

    function renderHome() {
      document.getElementById("backBtn").style.display = "none";
      document.getElementById("title").innerText = "紅藍舞台 Control";
      document.getElementById("app").innerHTML =
        '<div class="card"><b>第八屆紅藍舞台</b><div class="meta">全球只允許一部裝置控制 Timecode。每組有自己的時間。Timecode 切換組別時，燈光、Spotlight、Sound 會立即跟隨。</div></div>' +
        '<div class="roles">' +
        '<button class="role" onclick="choose(\'timecode\')"><b>Timecode</b><span class="meta">切換目前組別，時間由 00:00 開始</span></button>' +
        '<button class="role" onclick="choose(\'light\')"><b>燈光</b><span class="meta">看到同一個時間</span></button>' +
        '<button class="role" onclick="choose(\'spotlight\')"><b>Spotlight</b><span class="meta">看到同一個時間</span></button>' +
        '<button class="role" onclick="choose(\'sound\')"><b>Sound</b><span class="meta">看到同一個時間</span></button>' +
        '</div>';
    }
    function choose(next) {
      if (next === "timecode") {
        call("claim", "&token=" + encodeURIComponent(deviceToken), function(data) {
          if (!data || data.claimed === false) return renderDenied();
          role = "timecode";
          document.getElementById("backBtn").style.display = "";
          document.getElementById("title").innerText = "紅藍舞台 · Timecode";
          apply(data);
        });
        return;
      }
      role = next;
      document.getElementById("backBtn").style.display = "";
      document.getElementById("title").innerText = "紅藍舞台 · " + ROLE_LABEL[role];
      render();
    }
    function backHome() {
      if (role === "timecode") call("release", "&token=" + encodeURIComponent(deviceToken));
      role = "";
      renderHome();
    }
    function renderDenied() {
      document.getElementById("backBtn").style.display = "";
      document.getElementById("title").innerText = "紅藍舞台 Control";
      document.getElementById("app").innerHTML = '<div class="card"><b>已有人在控制</b><div class="meta">世界上已有一部裝置在控制 Timecode。請等對方離開，或 20 秒後再試。</div></div>';
    }
    function cueRows(item) {
      var cues = (item && item.cues) || [];
      var now = elapsed();
      return cues.map(function(cue, i) {
        var text = role === "timecode" ? [cue.light, cue.spotlight, cue.sound].filter(Boolean).join(" / ") : (cue[ROLE_KEY[role]] || "");
        var at = parseTime(cue.time);
        var cls = "card cue";
        if (at != null) {
          var diff = at - now;
          if (diff < 0) cls += " past";
          else if (diff <= 5) cls += " urgent";
          else if (diff <= 15) cls += " soon";
        }
        return '<div class="' + cls + '"><div class="meta">' + esc(cue.time || ("時段 " + (i + 1))) + '</div><div>' + esc(text || "未填") + '</div></div>';
      }).join("");
    }
    function render() {
      if (!role) return renderHome();
      var item = items[index] || null;
      var next = items[index + 1];
      var html = '<div class="split"><div>';
      html += '<div class="now-label">同一時間只用一組 · 由 00:00 開始</div>';
      html += '<div class="clock" id="clock">' + fmt(elapsed()) + '</div>';
      html += '<div class="now-title">' + (item ? groupLabel(index) : "未有組別") + '</div>';
      html += '<div class="card"><b>' + esc(item ? item.title : "") + '</b><div class="meta">' + esc(item ? item.people : "") + '</div></div>';
      html += cueRows(item);
      if (role === "timecode") {
        html += '<div class="controls"><button onclick="clockCmd(\'' + (clock.running ? "pause" : "start") + '\')">' + (clock.running ? "暫停" : "開始") + '</button><button class="ghost" onclick="clockCmd(\'reset\')">重設</button></div>';
        html += '<div class="controls"><button class="ghost" onclick="move(-1)">上一組</button><button onclick="move(1)">下一組</button></div>';
      }
      if (next) html += '<div class="card"><div class="meta">下一組</div><b>' + groupLabel(index + 1) + '</b><div>' + esc(next.title) + '</div></div>';
      html += '</div><div class="cue-list' + (role === "timecode" ? " timecode" : "") + '" id="cueList">';
      if (!items.length) html += '<div class="card">未有項目。請在「節目流程」填寫。</div>';
      items.forEach(function(row, i) {
        var cls = "item" + (i < index ? " past" : i === index ? " current" : i === index + 1 ? " next" : "");
        html += '<div class="' + cls + '" id="item-' + i + '" onclick="jump(' + i + ')"><div class="no">' + groupLabel(i) + (i === index ? ' · 使用中' : '') + '</div><div class="title">' + esc(row.title) + '</div><div class="meta">' + esc(row.people) + '</div></div>';
      });
      html += '</div></div>';
      document.getElementById("app").innerHTML = html;
    }
    function apply(data) {
      if (!data || !data.success) return;
      if (role === "timecode" && data.denied) return renderDenied();
      items = data.items || [];
      var nextIndex = Number(data.index || 0);
      var switched = role && nextIndex !== lastIndex && lastIndex !== -1;
      index = nextIndex;
      if (data.clock) clock = data.clock;
      if (data.serverNow) serverSkew = Number(data.serverNow) - Date.now();
      if (switched && role !== "timecode") beep();
      lastIndex = index;
      if (role) render();
    }
    function call(action, extra, done) {
      var cb = "cb" + Date.now() + Math.floor(Math.random() * 1000);
      window[cb] = function(data) {
        if (done) done(data); else apply(data);
        try { delete window[cb]; } catch (e) {}
      };
      var s = document.createElement("script");
      s.src = APPS_SCRIPT_URL + "?action=" + action + (extra || "") + "&callback=" + cb;
      document.body.appendChild(s);
    }
    function clockCmd(cmd) { if (role === "timecode") call("clock", "&cmd=" + cmd + "&token=" + encodeURIComponent(deviceToken)); }
    function move(step) { if (role === "timecode") call("set", "&index=" + (index + step) + "&token=" + encodeURIComponent(deviceToken)); }
    function jump(i) { if (role === "timecode") call("set", "&index=" + i + "&token=" + encodeURIComponent(deviceToken)); }

    renderHome();
    call("get");
    setInterval(function() {
      var el = document.getElementById("clock");
      if (el) el.innerText = fmt(elapsed());
      if (role === "timecode") call("claim", "&token=" + encodeURIComponent(deviceToken));
      else if (role) call("get");
    }, 500);
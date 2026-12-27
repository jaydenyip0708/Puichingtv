document.getElementById('root').innerHTML="<header class=\"top\">\n    <div class=\"top-inner\">\n      <h1>\u5831\u540d\u5f8c\u53f0</h1>\n      <a class=\"back\" href=\"/rbs/\">\u8fd4\u56de\u7d05\u85cd\u821e\u53f0</a><button type=\"button\" onclick=\"loadOverview(); showGroup(group);\">\u91cd\u65b0\u6574\u7406</button>\n    </div>\n  </header>\n  <main class=\"wrap\">\n    <div class=\"groups\" id=\"overview\"></div>\n    <div class=\"tabs\">\n      <button id=\"tab-competition\" class=\"on\" type=\"button\" onclick=\"showGroup('competition')\">\u7af6\u8cfd\u7d44</button>\n      <button id=\"tab-performance\" type=\"button\" onclick=\"showGroup('performance')\">\u8868\u6f14\u7d44</button>\n    </div>\n    <div id=\"list\"></div>\n  </main>";
var API = "https://script.google.com/macros/s/AKfycbwCcwpUt1j_JTa6aXTRiQ2dL4UCtCT5RzvRpE7buBozuxHC2Q3sB8bhzc8HkIT22yUl/exec";
    var group = "competition";
    function esc(text) {
      return String(text || "").replace(/[&<>\"]/g, function(ch) {
        if (ch === "&") return "&" + "amp;";
        if (ch === "<") return "&" + "lt;";
        if (ch === ">") return "&" + "gt;";
        return "&" + "quot;";
      });
    }
    function call(params) {
      return fetch(API + "?" + params + "&t=" + Date.now(), { redirect: "follow", cache: "no-store" }).then(function(r) {
        if (!r.ok) throw new Error("讀取失敗");
        return r.json();
      }).catch(function() {
        return new Promise(function(resolve, reject) {
          var cb = "cb" + Date.now() + Math.floor(Math.random() * 1000);
          var done = false;
          var timer = setTimeout(function() { if (!done) { done = true; reject(new Error("逾時")); } }, 10000);
          window[cb] = function(data) {
            if (done) return;
            done = true;
            clearTimeout(timer);
            delete window[cb];
            resolve(data || {});
          };
          var s = document.createElement("script");
          s.src = API + "?" + params + "&callback=" + cb + "&t=" + Date.now();
          s.onerror = function() { if (!done) { done = true; clearTimeout(timer); reject(new Error("連線失敗")); } };
          document.body.appendChild(s);
        });
      });
    }
    function groupCard(key, title, info) {
      var closed = !!(info && info.closed);
      return '<section class="card"><h2>' + title + ' <span class="badge ' + (closed ? "closed" : "open") + '">' + (closed ? "已關閉" : "開啟中") + '</span></h2>' +
        '<div class="meta">截止日期：' + esc((info && info.deadline) || "未設定") + '</div>' +
        '<div class="meta">已報名：' + ((info && info.count) || 0) + ' 組</div>' +
        '<div class="row">' +
        '<button type="button" onclick="toggleStatus(\'' + key + '\',' + (closed ? 0 : 1) + ')">' + (closed ? "開啟報名" : "關閉報名") + '</button>' +
        '<input id="date-' + key + '" type="date" value="' + toInput(info && info.deadline) + '">' +
        '<button type="button" class="ghost" onclick="saveDate(\'' + key + '\')">儲存截止日期</button>' +
        '</div></section>';
    }
    function toInput(text) {
      var m = String(text || "").match(/(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})/);
      if (!m) return "";
      return m[1] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[3]).slice(-2);
    }
    function loadOverview() {
      call("action=getAdminOverview").then(function(res) {
        if (!res || res.message === "Puiching TV API v4 is running" || !res.competition) {
          document.getElementById("overview").innerHTML = '<div class="card empty">報名後端未更新。請把報名的 Code.gs 部署成新版本。</div>';
          return;
        }
        document.getElementById("overview").innerHTML =
          groupCard("competition", "競賽組", res.competition) +
          groupCard("performance", "表演組", res.performance);
      }).catch(function() {
        document.getElementById("overview").innerHTML = groupCard("competition", "競賽組", {}) + groupCard("performance", "表演組", {}) + '<div class="card empty">讀取失敗，請重新整理</div>';
      });
    }
    function showGroup(next) {
      group = next;
      document.getElementById("tab-competition").className = next === "competition" ? "on" : "";
      document.getElementById("tab-performance").className = next === "performance" ? "on" : "";
      document.getElementById("list").innerHTML = '<div class="card empty">載入中...</div>';
      call("action=listRegistrations&group=" + next).then(function(res) {
        var items = (res && res.items) || [];
        if (!items.length) {
          document.getElementById("list").innerHTML = '<div class="card empty">未有報名</div>';
          return;
        }
        var rows = items.map(function(item) {
          return "<tr><td>" + esc(item.time) + "</td><td>" + esc(item.leaderName) + "<div class='meta'>" + esc(item.leaderClass) + "</div></td><td>" + esc(item.performance) + "</td><td>" + esc(item.members).replace(/\n/g, "<br>") + "</td><td>" + esc(item.email) + "</td></tr>";
        }).join("");
        document.getElementById("list").innerHTML = "<table><thead><tr><th>時間</th><th>組長</th><th>表演內容</th><th>組員</th><th>電郵</th></tr></thead><tbody>" + rows + "</tbody></table>";
      }).catch(function() {
        document.getElementById("list").innerHTML = '<div class="card empty">讀取失敗</div>';
      });
    }
    function toggleStatus(key, status) {
      call("action=setStatus&group=" + key + "&status=" + status).then(function() { loadOverview(); showGroup(group); });
    }
    function saveDate(key) {
      var date = document.getElementById("date-" + key).value;
      call("action=setDeadline&group=" + key + "&date=" + encodeURIComponent(date)).then(function() { loadOverview(); });
    }
    document.getElementById("overview").innerHTML = groupCard("competition", "競賽組", {}) + groupCard("performance", "表演組", {});
    loadOverview();
    showGroup("competition");
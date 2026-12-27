document.getElementById('root').innerHTML="<header class=\"top\">\n    <div class=\"top-inner\">\n      <p class=\"kicker\">26/27 \u5b78\u5e74</p>\n      <h1>\u7b2c\u516b\u5c46\u7d05\u85cd\u821e\u53f0\u5831\u540d\u8868\uff08\u8868\u6f14\u7d44\uff09</h1>\n      <p class=\"sub\">\u6b61\u8fce\u5927\u5bb6\u53c3\u52a0\u7b2c\u516b\u5c46\u7d05\u85cd\u821e\u53f0</p>\n    </div>\n  </header>\n  <div class=\"wrap\">\n    <section class=\"panel\">\n      <div class=\"panel-h\">\u6d3b\u52d5\u8cc7\u6599</div>\n      <div class=\"panel-b\">\n        <table class=\"facts\">\n          <tr><th>\u65e5\u671f</th><td>1\u670825\u65e5\uff08\u661f\u671f\u4e00\uff09</td></tr>\n          <tr><th>\u6642\u9593</th><td>17:30</td></tr>\n          <tr><th>\u5730\u9ede</th><td>H8 \u79ae\u5802</td></tr>\n          <tr><th>\u5c0d\u8c61</th><td>\u5169\u6821\u90e8\u5e2b\u751f\u3001\u6821\u53cb</td></tr>\n          <tr><th>\u622a\u6b62</th><td id=\"deadlineText\">\u8b80\u53d6\u4e2d...</td></tr>\n        </table>\n      </div>\n    </section>\n\n    <section class=\"panel\">\n      <div class=\"panel-h\">\u5831\u540d\u8aaa\u660e</div>\n      <div class=\"panel-b\">\n        <p class=\"copy\">\n          \u8868\u73fe\u5f62\u5f0f\u53ca\u984c\u6750\u4e0d\u9650\u3002\u8acb\u5927\u5bb6\u76e1\u60c5\u767c\u63ee\u5275\u610f\u3002<br>\n          \u6b61\u8fce\u6821\u53cb\u3001032\u3001188 \u5831\u540d\uff0c\u500b\u4eba\u6216\u7d44\u968a\u90fd\u53ef\u4ee5\u3002\n        </p>\n        <p class=\"rule\">\u6bcf\u4eba\u6700\u591a\u53ea\u80fd\u53c3\u52a0\u5169\u7d44\uff08\u4e0d\u9650\u500b\u4eba\u6216\u5718\u968a\uff09\u3002</p>\n        <p class=\"foot\">\u8acb\u5148\u7528 Google \u5e33\u865f\u767b\u5165\u3002\u672c\u8868\u6703\u6536\u96c6\u4f5c\u7b54\u8005\u7684\u96fb\u5b50\u90f5\u4ef6\u5730\u5740\u3002</p>\n      </div>\n    </section>\n\n    <section class=\"panel\">\n      <div class=\"panel-h\">\u767b\u5165</div>\n      <div class=\"panel-b\" id=\"loginGate\">\n        <button type=\"button\" id=\"googleLogin\" onclick=\"doGoogleLogin()\">\n          <svg width=\"18\" height=\"18\" viewBox=\"0 0 48 48\"><path fill=\"#FFC107\" d=\"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z\"/><path fill=\"#FF3D00\" d=\"M6.3 14.7l6.6 4.8C14.7 16 19 12 24 12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.6 8.3 6.3 14.7z\"/><path fill=\"#4CAF50\" d=\"M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z\"/><path fill=\"#1976D2\" d=\"M43.6 20.5H42V20H24v8h11.3c-1.1 3.2-3.5 5.7-6.6 7.1l6.3 5.3C37.4 38.3 44 34 44 24c0-1.2-.1-2.3-.4-3.5z\"/></svg>\n          Log in with Google\n        </button>\n        <div class=\"account\" id=\"loginEmail\"></div>\n        <div class=\"msg\" id=\"loginMsg\"></div>\n      </div>\n    </section>\n\n    <div class=\"status\" id=\"statusBox\"></div>\n\n    <form id=\"form\">\n      <section class=\"panel\">\n        <div class=\"panel-h\">\u7d44\u9577\u8cc7\u6599</div>\n        <div class=\"panel-b\">\n          <div class=\"row\">\n            <label class=\"field\">\u7d44\u9577\u59d3\u540d <span class=\"req\">*</span></label>\n            <input type=\"text\" name=\"leaderName\" required>\n          </div>\n          <div class=\"row\">\n            <label class=\"field\">\u7d44\u9577\u73ed\u5225\u6216\u7d1a\u793e <span class=\"req\">*</span><span class=\"hint\">\u4f8b\uff1aS6A / \u6069\u793e\u3002\u6821\u53cb\u586b\u7d1a\u793e\uff0c\u5728\u8b80\u540c\u5b78\u586b\u73ed\u7d1a\u3002</span></label>\n            <input type=\"text\" name=\"leaderClass\" required>\n          </div>\n          <div class=\"grid\">\n            <div class=\"row\">\n              <label class=\"field\">\u7d44\u9577\u806f\u7d61\u96fb\u8a71 <span class=\"req\">*</span></label>\n              <input type=\"tel\" name=\"phone\" required>\n            </div>\n            <div class=\"row\">\n              <label class=\"field\">\u7d44\u9577 WeChat ID <span class=\"req\">*</span></label>\n              <input type=\"text\" name=\"wechat\" required>\n            </div>\n          </div>\n        </div>\n      </section>\n\n      <section class=\"panel\">\n        <div class=\"panel-h\">\u7d44\u54e1\u53ca\u8868\u6f14</div>\n        <div class=\"panel-b\">\n          <div class=\"row\">\n            <label class=\"field\">\u7d44\u54e1\u59d3\u540d\u53ca\u73ed\u5225 <span class=\"req\">*</span><span class=\"hint\">\u4f8b\uff1aXXX XXX S6A, XXX S6C\u3002\u500b\u4eba\u53c3\u8cfd\u53ef\u586b\u300c\u500b\u4eba\u300d\u3002</span></label>\n            <textarea name=\"members\" required></textarea>\n          </div>\n          <div class=\"row\">\n            <label class=\"field\">\u8868\u6f14\u5167\u5bb9 <span class=\"req\">*</span></label>\n            <div class=\"checks\">\n              <label class=\"check\"><input type=\"checkbox\" name=\"performance\" value=\"\u5531\u6b4c\"> \u5531\u6b4c</label>\n              <label class=\"check\"><input type=\"checkbox\" name=\"performance\" value=\"\u8df3\u821e\"> \u8df3\u821e</label>\n              <label class=\"check\"><input type=\"checkbox\" name=\"performance\" value=\"\u8b8a\u9b54\u8853\"> \u8b8a\u9b54\u8853</label>\n              <label class=\"check\"><input type=\"checkbox\" name=\"performance\" value=\"\u5bf5\u7269\u8868\u6f14\"> \u5bf5\u7269\u8868\u6f14</label>\n              <label class=\"check\"><input type=\"checkbox\" name=\"performance\" value=\"\u5eda\u85dd\u8868\u6f14\"> \u5eda\u85dd\u8868\u6f14</label>\n              <label class=\"check\"><input type=\"checkbox\" name=\"performance\" value=\"\u6a02\u5668\u8868\u6f14\"> \u6a02\u5668\u8868\u6f14</label>\n              <label class=\"check other\"><input type=\"checkbox\" name=\"performance\" value=\"\u5176\u4ed6\" id=\"otherCheck\"> \u5176\u4ed6\uff1a<input type=\"text\" id=\"otherText\"></label>\n            </div>\n          </div>\n          <input type=\"hidden\" id=\"email\">\n          <input type=\"hidden\" id=\"rowIndex\">\n          <div class=\"actions\">\n            <button type=\"submit\" id=\"submitBtn\">\u63d0\u4ea4</button>\n            <button type=\"button\" id=\"newBtn\" onclick=\"startNew()\">\u65b0\u589e\u53e6\u4e00\u7d44</button>\n          </div>\n          <div class=\"msg\" id=\"msg\"></div>\n        </div>\n      </section>\n    </form>\n  </div>";
var GROUP = "performance";
    var APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwCcwpUt1j_JTa6aXTRiQ2dL4UCtCT5RzvRpE7buBozuxHC2Q3sB8bhzc8HkIT22yUl/exec";
    var GOOGLE_CLIENT_ID = "842172643393-rgaomajla5lpv6013m2rrk3taurvc5c6.apps.googleusercontent.com";
    var KEY = "redblue_stage_" + GROUP;
    var googleAuthClient = null;
    var loggedEmail = "";
    var deadlineClosed = false;

    function applyDeadline(info) {
      var expired = !!(info && info.expired);
      deadlineClosed = !!(info && info.closed);
      var el = document.getElementById("deadlineText");
      if (el) el.innerText = (info && info.deadline) ? info.deadline : "未設定";
      var form = document.getElementById("form");
      var login = document.getElementById("loginGate");
      if (deadlineClosed) {
        if (form) form.style.display = "none";
        if (login) login.style.display = "none";
        var box = document.getElementById("statusBox");
        if (!box) {
          box = document.createElement("section");
          box.id = "statusBox";
          box.className = "panel";
          var wrap = document.querySelector(".wrap");
          if (wrap) wrap.insertBefore(box, wrap.firstChild);
        }
        box.className = "panel";
        box.innerHTML = '<div class="panel-h">' + (expired ? "已結束" : "暫時關閉") + '</div><div class="panel-b"><p class="copy">' + (expired ? "報名已結束。" : "報名暫時關閉。") + '</p></div>';
        return;
      }
      if (form) form.style.display = loggedEmail ? "block" : "none";
    }

    function loadDeadline() {
      fetch(APPS_SCRIPT_URL + "?action=getDeadline&group=" + GROUP)
        .then(function(r) { return r.json(); })
        .then(function(res) { applyDeadline(res || {}); })
        .catch(function() {
          var el = document.getElementById("deadlineText");
          if (el) el.innerText = "讀取失敗";
        });
    }

    function show(id, text, isError) {
      var msg = document.getElementById(id);
      if (!msg) return;
      msg.className = "msg" + (text ? " show" + (isError ? " err" : "") : "");
      msg.innerText = text || "";
    }

    function saveLocal(extra) {
      var form = document.getElementById("form");
      var checked = Array.from(form.querySelectorAll('input[name="performance"]:checked')).map(function(el) { return el.value; });
      var data = {
        group: GROUP,
        email: loggedEmail,
        rowIndex: document.getElementById("rowIndex").value,
        leaderName: form.leaderName.value,
        leaderClass: form.leaderClass.value,
        phone: form.phone.value,
        wechat: form.wechat.value,
        members: form.members.value,
        performance: checked.map(function(item) { return item === "其他" ? "其他：" + document.getElementById("otherText").value.trim() : item; }).join("、"),
        updatedAt: new Date().toISOString()
      };
      if (extra) Object.keys(extra).forEach(function(k) { data[k] = extra[k]; });
      try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
    }

    function readLocal() {
      try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; }
    }

    function doGoogleLogin() {
      show("loginMsg", "", false);
      if (!window.google || !google.accounts || !google.accounts.oauth2) {
        show("loginMsg", "Google 服務尚未載入，請重新整理", true);
        return;
      }
      if (!googleAuthClient) {
        googleAuthClient = google.accounts.oauth2.initTokenClient({
          client_id: GOOGLE_CLIENT_ID,
          scope: "openid email profile",
          callback: function(tokenResponse) {
            if (!tokenResponse || tokenResponse.error || !tokenResponse.access_token) {
              show("loginMsg", "登入已取消", true);
              return;
            }
            fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
              headers: { Authorization: "Bearer " + tokenResponse.access_token }
            }).then(function(r) { return r.json(); }).then(function(info) {
              var email = (info.email || "").trim().toLowerCase();
              if (!email) {
                loggedEmail = "";
                document.getElementById("email").value = "";
                document.getElementById("form").style.display = "none";
                show("loginMsg", "無法取得電郵", true);
                return;
              }
              loggedEmail = email;
              document.getElementById("email").value = email;
              document.getElementById("loginEmail").innerText = "已登入：" + email;
              show("loginMsg", "", false);
              document.getElementById("form").style.display = "block";
              document.getElementById("googleLogin").innerText = "切換 Google 帳號";
              loadLatest(email);
            }).catch(function() {
              show("loginMsg", "無法取得帳號資料", true);
            });
          }
        });
      }
      googleAuthClient.requestAccessToken({ prompt: "select_account" });
    }

    function loadLatest(email) {
      var status = document.getElementById("statusBox");
      status.className = "status show";
      status.innerText = "正在讀取你的報名紀錄...";
      fetch(APPS_SCRIPT_URL + "?action=getMyRegistration&group=" + GROUP + "&email=" + encodeURIComponent(email))
        .then(function(r) { return r.json(); })
        .then(function(res) {
          if (res && res.deadline) applyDeadline(res);
          if (res && res.success && res.data) {
            fillForm(res.data);
            saveLocal();
            status.innerText = deadlineClosed
              ? "已過截止日期，以下只可查看。"
              : "這是你最新的報名進度，可以修改後再更新。已報名 " + (res.count || 1) + " 組。";
            return;
          }
          var local = readLocal();
          var hasLocal = local && local.email === email && (!local.group || local.group === GROUP) && (local.leaderName || local.members || local.performance);
          if (hasLocal) {
            fillForm(local);
            status.innerText = "這部裝置有上次未完成或最新進度，可以繼續修改後提交。";
            return;
          }
          status.className = "status show";
          status.innerText = "未有之前的報名紀錄，可以填寫新報名。";
        }).catch(function() {
          var local = readLocal();
          if (local && local.email === email) {
            fillForm(local);
            status.className = "status show";
            status.innerText = "暫時讀不到伺服器，已顯示這部裝置的最新進度。";
          } else {
            status.className = "status";
          }
        });
    }

    function fillForm(item) {
      var form = document.getElementById("form");
      form.leaderName.value = item.leaderName || "";
      form.leaderClass.value = item.leaderClass || "";
      form.phone.value = item.phone || "";
      form.wechat.value = item.wechat || "";
      form.members.value = item.members || "";
      document.getElementById("rowIndex").value = item.rowIndex || "";
      document.getElementById("submitBtn").innerText = item.rowIndex ? "更新進度" : "提交";
      var parts = String(item.performance || "").split("、");
      form.querySelectorAll('input[name="performance"]').forEach(function(box) { box.checked = false; });
      document.getElementById("otherText").value = "";
      parts.forEach(function(part) {
        if (!part) return;
        if (part.indexOf("其他：") === 0) {
          document.getElementById("otherCheck").checked = true;
          document.getElementById("otherText").value = part.replace("其他：", "");
        } else {
          var box = form.querySelector('input[name="performance"][value="' + part + '"]');
          if (box) box.checked = true;
        }
      });
    }

    function startNew() {
      document.getElementById("rowIndex").value = "";
      document.getElementById("submitBtn").innerText = "提交";
      document.getElementById("statusBox").className = "status show";
      document.getElementById("statusBox").innerText = "正在新增另一組。每人最多兩組。";
    }

    document.getElementById("form").addEventListener("input", function() { if (loggedEmail) saveLocal(); });
    document.getElementById("form").addEventListener("submit", function(e) {
      e.preventDefault();
      var form = e.target;
      var checked = Array.from(form.querySelectorAll('input[name="performance"]:checked')).map(function(el) { return el.value; });
      var other = document.getElementById("otherText").value.trim();
      if (!checked.length) { show("msg", "請選擇表演內容", true); return; }
      if (checked.indexOf("其他") !== -1 && !other) { show("msg", "選擇「其他」請填寫內容", true); return; }
      var performance = checked.map(function(item) { return item === "其他" ? "其他：" + other : item; }).join("、");
      if (deadlineClosed) { show("msg", "報名已關閉", true); return; }
      var email = (loggedEmail || "").toLowerCase();
      if (!email) {
        document.getElementById("form").style.display = "none";
        show("loginMsg", "請先登入", true);
        return;
      }
      var data = {
        group: GROUP,
        rowIndex: document.getElementById("rowIndex").value,
        leaderName: form.leaderName.value.trim(),
        leaderClass: form.leaderClass.value.trim(),
        phone: form.phone.value.trim(),
        wechat: form.wechat.value.trim(),
        members: form.members.value.trim(),
        performance: performance,
        email: email
      };
      saveLocal(data);
      var btn = document.getElementById("submitBtn");
      btn.disabled = true;
      btn.innerText = "提交中...";
      fetch(APPS_SCRIPT_URL + "?action=submitRegistration&group=" + GROUP + "&payload=" + encodeURIComponent(JSON.stringify(data)))
        .then(function(r) { return r.json(); })
        .then(function(res) {
          btn.disabled = false;
          btn.innerText = data.rowIndex ? "更新進度" : "提交";
          show("msg", (res && res.message) || "提交失敗", !(res && res.success));
          if (res && res.success && res.rowIndex) {
            document.getElementById("rowIndex").value = res.rowIndex;
            btn.innerText = "更新進度";
            saveLocal();
          }
        }).catch(function(err) {
          btn.disabled = false;
          btn.innerText = "提交";
          show("msg", "提交失敗：" + err, true);
        });
    });

    document.getElementById("form").style.display = "none";
    loadDeadline();
    var saved = readLocal();
    if (saved && saved.email) {
      document.getElementById("loginEmail").innerText = "這部裝置上次使用：" + saved.email + "。請再登入以載入最新進度。";
    }
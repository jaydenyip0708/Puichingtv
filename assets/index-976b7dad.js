document.getElementById('root').innerHTML="<header class=\"top\">\n    <div class=\"top-inner\">\n      <p class=\"kicker\">26/27 \u5b78\u5e74</p>\n      <h1>\u7b2c\u516b\u5c46\u7d05\u85cd\u821e\u53f0\u6295\u7968</h1>\n      <p class=\"sub\">\u6bcf\u4eba\u53ea\u80fd\u6295\u4e00\u7968</p>\n    </div>\n  </header>\n  <div class=\"wrap\">\n    <div class=\"status\" id=\"closedBox\" style=\"display:none\">\u6295\u7968\u5df2\u95dc\u9589</div>\n    <div class=\"loader show\" id=\"loader\"><div class=\"spin\"></div></div>\n    <section class=\"panel\" id=\"loginPanel\" style=\"display:none\">\n      <div class=\"panel-h\">\u767b\u5165</div>\n      <div class=\"panel-b\" id=\"loginGate\">\n        <button type=\"button\" id=\"googleLogin\" onclick=\"doGoogleLogin()\">\n          <svg width=\"18\" height=\"18\" viewBox=\"0 0 48 48\"><path fill=\"#FFC107\" d=\"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z\"/><path fill=\"#FF3D00\" d=\"M6.3 14.7l6.6 4.8C14.7 16 19 12 24 12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.6 8.3 6.3 14.7z\"/><path fill=\"#4CAF50\" d=\"M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z\"/><path fill=\"#1976D2\" d=\"M43.6 20.5H42V20H24v8h11.3c-1.1 3.2-3.5 5.7-6.6 7.1l6.3 5.3C37.4 38.3 44 34 44 24c0-1.2-.1-2.3-.4-3.5z\"/></svg>\n          Log in with Google\n        </button>\n        <div class=\"account\" id=\"loginEmail\"></div>\n        <div class=\"msg\" id=\"loginMsg\"></div>\n        <p class=\"foot\">\u8acb\u5148\u7528 @g.puiching.edu.mo \u767b\u5165\u3002\u6bcf\u4eba\u53ea\u80fd\u6295\u4e00\u7968\u3002</p>\n      </div>\n    </section>\n    <div class=\"status\" id=\"statusBox\"></div>\n    <section class=\"panel\" id=\"vote\">\n      <div class=\"panel-h\">\u6295\u7968\u540d\u55ae</div>\n      <div class=\"panel-b\">\n        <input type=\"search\" id=\"search\" placeholder=\"\u641c\u5c0b\u540d\u7a31\u6216\u73ed\u5225\" oninput=\"renderList()\">\n        <div class=\"list\" id=\"list\"></div>\n        <button type=\"button\" id=\"submitBtn\" onclick=\"submitVote()\">\u63d0\u4ea4\u6295\u7968</button>\n        <div class=\"msg\" id=\"msg\"></div>\n      </div>\n    </section>\n  </div>";
var APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz7G8Ls7bGUIrZT0WJKjEaFC1OYZYaTVZ99wRH0v-eIiLrWzls_T8Rr5TH-zXGOGTS1/exec";
    var GOOGLE_CLIENT_ID = "842172643393-rgaomajla5lpv6013m2rrk3taurvc5c6.apps.googleusercontent.com";
    var loggedEmail = "";
    var loggedName = "";
    var candidates = [];
    var selected = "";
    var voted = false;
    var closed = false;
    var googleAuthClient = null;

    function show(id, text, isError) {
      var msg = document.getElementById(id);
      if (!msg) return;
      msg.className = "msg" + (text ? " show" : "");
      msg.innerText = text || "";
    }
    function esc(text) {
      var amp = String.fromCharCode(38) + "amp;";
      var lt = String.fromCharCode(38) + "lt;";
      var gt = String.fromCharCode(38) + "gt;";
      var quot = String.fromCharCode(38) + "quot;";
      return String(text || "").split("&").join(amp).split("<").join(lt).split(">").join(gt).split(String.fromCharCode(34)).join(quot);
    }
    function setLoading(on) {
      document.getElementById("loader").className = on ? "loader show" : "loader";
    }
    function checkOpen() {
      var status = document.getElementById("statusBox");
      var closedBox = document.getElementById("closedBox");
      closedBox.style.display = "none";
      document.getElementById("loginPanel").style.display = "none";
      document.getElementById("vote").style.display = "none";
      setLoading(true);
      callApi("action=getStatus").then(function(res) {
        closed = !!(res && res.closed);
        if (closed) {
          setLoading(false);
          closedBox.style.display = "";
          return;
        }
        return callApi("action=getCandidates").then(function(list) {
          candidates = (list && list.candidates) || [];
          setLoading(false);
          document.getElementById("loginPanel").style.display = "";
        });
      }).catch(function(err) {
        setLoading(false);
        status.className = "status show";
        status.innerText = "讀取失敗：" + (err && err.message ? err.message : "請重新整理");
      });
    }
    function doGoogleLogin() {
      if (closed) return;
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
              var name = (info.name || "").trim();
              if (!email.endsWith("@g.puiching.edu.mo")) {
                loggedEmail = "";
                loggedName = "";
                document.getElementById("vote").style.display = "none";
                document.getElementById("loginEmail").innerText = email ? ("目前帳號：" + email) : "";
                show("loginMsg", "沒有權限", true);
                return;
              }
              loggedEmail = email;
              loggedName = name;
              document.getElementById("loginEmail").innerText = "已登入：" + (name ? name + "（" + email + "）" : email);
              show("loginMsg", "", false);
              document.getElementById("googleLogin").innerText = "切換 Google 帳號";
              loadVote();
            }).catch(function() {
              show("loginMsg", "無法取得帳號資料", true);
            });
          }
        });
      }
      googleAuthClient.requestAccessToken({ prompt: "select_account" });
    }
    function callApi(params) {
      return new Promise(function(resolve, reject) {
        var cb = "voteCb" + Date.now() + Math.floor(Math.random() * 1000);
        var done = false;
        var timer = setTimeout(function() {
          if (done) return;
          done = true;
          delete window[cb];
          reject(new Error("逾時，沒有連到 Apps Script"));
        }, 12000);
        window[cb] = function(data) {
          if (done) return;
          done = true;
          clearTimeout(timer);
          delete window[cb];
          if (s.parentNode) s.parentNode.removeChild(s);
          resolve(data || {});
        };
        var s = document.createElement("script");
        s.src = APPS_SCRIPT_URL + "?" + params + "&callback=" + cb;
        s.onerror = function() {
          if (done) return;
          done = true;
          clearTimeout(timer);
          delete window[cb];
          reject(new Error("連線失敗"));
        };
        document.body.appendChild(s);
      });
    }
    function loadVote() {
      var status = document.getElementById("statusBox");
      status.className = "status show";
      setLoading(true); status.innerText = "";
      Promise.all([
        callApi("action=getMyVote&email=" + encodeURIComponent(loggedEmail))
      ]).then(function(res) {
        setLoading(false);
        var mine = res[0] || {};
        closed = !!(mine.closed);
        voted = !!(mine.voted);
        selected = mine.candidateId || "";
        if (closed) {
          document.getElementById("vote").style.display = "none";
          document.getElementById("loginPanel").style.display = "none";
          status.className = "status show";
          status.innerText = "投票已關閉";
          return;
        }
        document.getElementById("vote").style.display = "block";
        status.innerText = voted ? ("你已投票：" + (mine.candidateName || "")) : "請選擇一個選項。每人只能投一票。";
        document.getElementById("submitBtn").style.display = voted ? "none" : "";
        renderList();
      }).catch(function(err) {
        setLoading(false);
        status.className = "status show";
        status.innerText = "讀取失敗：" + (err && err.message ? err.message : "請重新整理");
      });
    }
    function renderList() {
      var q = document.getElementById("search").value.trim().toLowerCase();
      var html = candidates.filter(function(item) {
        return !q || (item.name + " " + item.klass + " " + item.note).toLowerCase().indexOf(q) !== -1;
      }).map(function(item) {
        var cls = "item" + (selected === item.id ? " selected" : "");
        return '<label class="' + cls + '"><input type="radio" name="candidate" value="' + esc(item.id) + '"' + (selected === item.id ? " checked" : "") + (voted ? " disabled" : "") + ' onchange="selected=this.value; renderList()"><div><b>' + esc(item.name) + '</b><div class="meta">' + esc(item.klass) + (item.note ? " · " + esc(item.note) : "") + '</div></div></label>';
      }).join("");
      document.getElementById("list").innerHTML = html || '<div class="meta">未有符合的名單</div>';
    }
    function submitVote(tryNo) {
      if (!loggedEmail || voted || closed) return;
      if (!selected) { show("msg", "請選擇一個選項", true); return; }
      tryNo = tryNo || 1;
      var btn = document.getElementById("submitBtn");
      btn.disabled = true;
      btn.innerText = tryNo === 1 ? "提交中..." : "人多，再試第 " + tryNo + " 次...";
      show("msg", "", false);
      callApi("action=submitVote&email=" + encodeURIComponent(loggedEmail) + "&name=" + encodeURIComponent(loggedName) + "&candidateId=" + encodeURIComponent(selected))
        .then(function(res) {
          if (res && res.success) {
            return callApi("action=getMyVote&email=" + encodeURIComponent(loggedEmail)).then(function(check) {
              if (check && check.voted) {
                voted = true;
                btn.style.display = "none";
                document.getElementById("statusBox").innerText = "已寫入 Sheet：" + (check.candidateName || res.candidateName || "");
                renderList();
              } else {
                btn.disabled = false;
                btn.innerText = "提交投票";
                show("msg", "伺服器說成功，但 Sheet 讀不到。請重新整理 Sheet 的「投票紀錄」。", true);
              }
            });
          }
          if (res && res.voted) {
            voted = true;
            btn.style.display = "none";
            document.getElementById("statusBox").innerText = "你已經投過票";
            return;
          }
          if ((res && res.busy) && tryNo < 8) {
            setTimeout(function() { submitVote(tryNo + 1); }, 1200);
            return;
          }
          btn.disabled = false;
          btn.innerText = "提交投票";
          show("msg", (res && res.message) || "提交失敗，請再按一次", true);
        })
        .catch(function(err) {
          if (tryNo < 8) {
            setTimeout(function() { submitVote(tryNo + 1); }, 1200);
            return;
          }
          btn.disabled = false;
          btn.innerText = "提交投票";
          show("msg", (err && err.message) || "提交失敗，請再按一次", true);
        });
    }
    checkOpen();
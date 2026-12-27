document.getElementById('root').innerHTML="<header class=\"top\">\n    <div class=\"top-inner\">\n      <p class=\"kicker\">26/27 \u5b78\u5e74</p>\n      <h1>\u7b2c\u516b\u5c46\u7d05\u85cd\u821e\u53f0</h1>\n      <p class=\"sub\">\u5feb\u6377\u5165\u53e3</p>\n    </div>\n  </header>\n  <main class=\"wrap\">\n    <div class=\"grid\" id=\"list\">\n      <div class=\"msg\">\u8f09\u5165\u4e2d...</div>\n    </div>\n  </main>";
function esc(text) {
      return String(text || "").replace(/[&<>"]/g, function(ch) {
        if (ch === "&") return "&" + "amp;";
        if (ch === "<") return "&" + "lt;";
        if (ch === ">") return "&" + "gt;";
        return "&" + "quot;";
      });
    }
    function card(name, url, extra) {
      return '<a class="card' + (extra || "") + '" href="' + esc(url) + '"><b>' + esc(name) + '</b><span>' + esc(url.replace("https://puichingtv.top", "")) + '</span></a>';
    }
    function showLinks(links) {
      var html = card("報名後台", "/rbs/registration/", " admin");
      (links || []).forEach(function(item) {
        if ((item.url || "").indexOf("/rbs/registration/") !== -1 && (item.url || "").indexOf("/competition") === -1 && (item.url || "").indexOf("/performance") === -1) return;
        html += card(item.name, item.url);
      });
      document.getElementById("list").innerHTML = html;
    }
    window.google = window.google || {};
    google.visualization = google.visualization || {};
    google.visualization.Query = google.visualization.Query || {};
    google.visualization.Query.setResponse = function(res) {
      var rows = (((res || {}).table || {}).rows) || [];
      var links = rows.map(function(row) {
        var cells = row.c || [];
        var url = cells[0] && cells[0].v ? String(cells[0].v).trim() : "";
        var name = cells[1] && cells[1].v ? String(cells[1].v).trim() : "";
        return { url: url, name: name || url };
      }).filter(function(item) { return item.url.indexOf("http") === 0; });
      showLinks(links);
    };
    var script = document.createElement("script");
    script.src = "https://docs.google.com/spreadsheets/d/1MM-JZpI8kFrou4ASU2ZtvHbMDniMg6-UqRwOyHLSm9A/gviz/tq?tqx=out:json";
    script.onerror = function() { showLinks([]); };
    document.body.appendChild(script);
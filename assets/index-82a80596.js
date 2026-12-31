document.getElementById('root').innerHTML="<!-- \u5168\u87a2\u5e55\u8f09\u5165\u906e\u7f69\uff1a\u8cc7\u6599\u8f09\u5165\u5b8c\u6210\u524d\u5c01\u9396\u6240\u6709\u64cd\u4f5c -->\n  <div id=\"loadingOverlay\" class=\"hidden\">\n    <div class=\"loading-spinner\"></div>\n    <div class=\"loading-text\">\u8f09\u5165\u4e2d...</div>\n    <div class=\"loading-sub\" id=\"loadingStatus\">\u6b63\u5728\u53d6\u5f97\u5e33\u865f\u8207\u6b0a\u9650\u8cc7\u6599</div>\n  </div>\n\n\n  <!-- \u5074\u908a\u9078\u55ae -->\n  <div id=\"sideMenuOverlay\" onclick=\"closeSideMenu()\" style=\"display:none; position:fixed; inset:0; background:rgba(15,23,42,0.45); z-index:1100; backdrop-filter:blur(2px);\"></div>\n  <div id=\"sideMenu\" style=\"position:fixed; top:0; left:0; height:100%; width:280px; background:#ffffff; z-index:1110; transform:translateX(-100%); transition:transform 0.28s cubic-bezier(0.4,0,0.2,1); box-shadow:4px 0 24px rgba(15,23,42,0.12); display:flex; flex-direction:column;\">\n    <div style=\"padding:20px 20px 12px; border-bottom:1px solid #f1f5f9; display:flex; justify-content:space-between; align-items:center;\">\n      <div>\n        <div style=\"font-weight:700; font-size:1.05rem; color:#0f172a;\">\u9078\u55ae</div>\n        <div style=\"font-size:0.75rem; color:#64748b; margin-top:2px;\">Puiching TV</div>\n      </div>\n      <button type=\"button\" class=\"btn-close\" onclick=\"closeSideMenu()\"></button>\n    </div>\n    <div style=\"padding:12px 12px; flex:1; overflow-y:auto;\">\n      <button type=\"button\" class=\"side-menu-item\" onclick=\"switchToView('calendar'); closeSideMenu();\">\n        <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/></svg>\n        <span>\u6708\u66c6</span>\n      </button>\n      <button type=\"button\" class=\"side-menu-item\" onclick=\"switchToView('list'); closeSideMenu();\">\n        <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><path d=\"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01\"/></svg>\n        <span>\u9032\u5ea6</span>\n      </button>\n      <button type=\"button\" class=\"side-menu-item\" id=\"sideActivityBtn\" onclick=\"openActivityPanel(); closeSideMenu();\">\n        <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/></svg>\n        <span>\u62cd\u651d\u6d3b\u52d5</span>\n      </button>\n      <button type=\"button\" class=\"side-menu-item\" onclick=\"openProfilePanel(); closeSideMenu();\">\n        <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/></svg>\n        <span>\u500b\u4eba</span>\n      </button>\n      <div style=\"height:1px; background:#f1f5f9; margin:8px 4px;\"></div>\n      <button type=\"button\" class=\"side-menu-item\" id=\"sideAdminBtn\" style=\"display:none;\" onclick=\"openAdminPanel(); closeSideMenu();\">\n        <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z\"/></svg>\n        <span>\u5f8c\u53f0</span>\n      </button>\n      <div style=\"height:1px; background:#f1f5f9; margin:8px 4px;\"></div>\n      <button type=\"button\" class=\"side-menu-item\" onclick=\"logoutUser(); closeSideMenu();\" style=\"color:#b91c1c;\">\n        <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"/><path d=\"M16 17l5-5-5-5\"/><path d=\"M21 12H9\"/></svg>\n        <span>\u767b\u51fa</span>\n      </button>\n    </div>\n  </div>\n  \n\n  <!-- Header \u9802\u6b04  -->\n  <header class=\"app-header mb-3\">\n    <div class=\"container-fluid d-flex align-items-center justify-content-between p-0\">\n      <div class=\"d-flex align-items-center gap-1 gap-sm-2\">\n        <button type=\"button\" class=\"btn btn-link p-1\" id=\"hamburgerBtn\" onclick=\"toggleSideMenu()\" style=\"color:#0f172a;\">\n          <svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 12h18M3 6h18M3 18h18\"/></svg>\n        </button>\n        <img src=\"data:image/png;base64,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\" alt=\"Puiching TV Logo\" class=\"brand-logo\" onerror=\"this.style.display='none'; this.nextElementSibling.style.display='flex';\">\n        <span class=\"brand-fallback\">PT</span>\n        <h6 class=\"mb-0 fw-bold header-title-text\" style=\"letter-spacing: -0.3px;\">Puiching TV \u5f71\u7247\u7ba1\u7406\u7cfb\u7d71 </h6>\n      </div>\n      <div class=\"d-flex gap-2 align-items-center\">\n        <div class=\"user-chip\" id=\"userChip\" onclick=\"openProfilePanel()\" style=\"cursor:pointer;\">\n          <div class=\"user-avatar\" id=\"userAvatar\">\n            <svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n              <path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/>\n              <circle cx=\"12\" cy=\"7\" r=\"4\"/>\n            </svg>\n          </div>\n          <span id=\"currentUserDisplay\" class=\"user-name\"></span>\n        </div>\n      </div>\n    </div>\n  </header>\n\n  <div class=\"container-fluid pb-5 px-2 px-md-3\">\n    <div class=\"row g-3\" id=\"mainRow\">\n      \n      <!-- \u5de6\u5074\u65b0\u589e\u5c08\u6848\u8868\u55ae  -->\n      <div class=\"col-12 col-lg-3\" id=\"leftPanel\">\n        <button class=\"btn btn-outline-dark btn-sm w-100 d-lg-none mb-2 py-2 fw-bold d-flex justify-content-between align-items-center\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#formCollapse\" aria-expanded=\"false\">\n          <span>\u65b0\u589e\u5c08\u6848\u9805\u76ee </span>\n          <span style=\"font-size: 0.8rem;\">\u9ede\u64ca\u5c55\u958b  / \u6536\u5408 </span>\n        </button>\n\n        <div class=\"collapse d-lg-block\" id=\"formCollapse\">\n          <div class=\"card p-3\">\n            <h6 class=\"fw-bold mb-3 d-none d-lg-block\">\u65b0\u589e\u5c08\u6848\u9805\u76ee </h6>\n            <form id=\"projectForm\" onsubmit=\"handleSubmit(this)\">\n              <div class=\"mb-2\">\n                <label class=\"form-label mb-1\">\u7bc0\u76ee\u540d\u7a31 </label>\n                <input type=\"text\" name=\"title\" id=\"titleInput\" class=\"form-control form-control-sm\" placeholder=\"\u7d05\u85cd\u6a94\u6848 _\u958b\u5b78\u79ae\" required style=\"border-radius: 8px; min-height: 38px;\">\n              </div>\n              \n              <div class=\"mb-2\">\n                <label class=\"form-label mb-1\">\u985e\u5225 </label>\n                <select name=\"category\" id=\"catSelect\" class=\"form-select form-select-sm\" required></select>\n              </div>\n\n              <div class=\"mb-2\">\n                <label class=\"form-label mb-1\">\u5c08\u6848\u8ca0\u8cac\u4eba </label>\n                <select name=\"leader\" id=\"leaderSelect\" class=\"form-select form-select-sm\"></select>\n              </div>\n\n              <div class=\"mb-2\">\n                <label class=\"form-label mb-1\">\u526a\u63a5\u5e2b </label>\n                <select name=\"editor\" id=\"editorSelect\" class=\"form-select form-select-sm\"></select>\n              </div>\n              <div class=\"mb-2\" id=\"coverDesignerGroup\">\n                <label class=\"form-label mb-1\">\u5c01\u9762\u8a2d\u8a08\uff08IG \u5fc5\u586b\uff09</label>\n                <select name=\"coverDesigner\" id=\"coverDesignerSelect\" class=\"form-select form-select-sm\"></select>\n              </div>\n              <div class=\"mb-2\">\n                <label class=\"form-label mb-1\">\u5f71\u7247\u9023\u7d50 </label>\n                <input type=\"url\" name=\"driveUrl\" class=\"form-control form-control-sm\" placeholder=\"https://drive.google.com/...\" style=\"border-radius: 8px; min-height: 38px;\">\n              </div>\n              <div class=\"mb-2\" id=\"coverUrlGroup\">\n                <label class=\"form-label mb-1\">\u5c01\u9762\u9023\u7d50</label>\n                <input type=\"text\" name=\"coverUrl\" id=\"coverUrlInput\" class=\"form-control form-control-sm\" placeholder=\"https://drive.google.com/...\" style=\"border-radius: 8px; min-height: 38px;\">\n              </div>\n              \n              <div class=\"mb-2\">\n                <label class=\"form-label mb-1\">IG \u7248\u9810\u8a08\u4e0a\u67b6\u65e5\uff08\u7559\u7a7a\u5373\u4e0d\u767c\u4f48\uff09</label>\n                <input type=\"date\" name=\"targetDate\" class=\"form-control form-control-sm\" style=\"border-radius: 8px; min-height: 38px;\">\n              </div>\n\n              <div class=\"p-2 my-2 border rounded bg-light\">\n                <div class=\"form-check form-switch mb-0\">\n                  <input class=\"form-check-input\" type=\"checkbox\" id=\"tdmSwitch\" name=\"needTdm\" value=\"\u662f\" onchange=\"toggleTdmDate(this.checked)\">\n                  <label class=\"form-check-label small fw-semibold\" for=\"tdmSwitch\">\u9700\u8981\u7368\u7acb  TDM \u7248\u672c </label>\n                </div>\n                <div id=\"tdmDateGroup\" class=\"mt-2\" style=\"display: none;\">\n                  <label class=\"form-label mb-1 text-muted\">TDM \u7248\u9810\u8a08\u4ea4\u7247\u65e5 </label>\n                  <input type=\"date\" name=\"tdmDate\" id=\"tdmDateInput\" class=\"form-control form-control-sm\" style=\"border-radius: 8px; min-height: 38px;\">\n                </div>\n              </div>\n\n              <div class=\"mb-3\">\n                <label class=\"form-label mb-1\">\u6587\u6848 </label>\n                <textarea name=\"notes\" class=\"form-control form-control-sm\" rows=\"2\" style=\"border-radius: 8px;\"></textarea>\n              </div>\n              <button type=\"submit\" class=\"btn btn-primary btn-sm w-100 py-2\" id=\"subBtn\" style=\"min-height: 42px;\">\u5efa\u7acb\u9805\u76ee </button>\n            </form>\n          </div>\n        </div>\n      </div>\n\n      <!-- \u53f3\u5074\u8996\u5716  -->\n      <div class=\"col-12 col-lg-9\" id=\"rightPanel\">\n        <div class=\"card p-2 p-md-3\">\n          \n          <div class=\"d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3\">\n            <ul class=\"nav nav-pills w-100 w-md-auto d-none\" id=\"viewTabs\">\n              <li class=\"nav-item flex-fill text-center\">\n                <button class=\"nav-link active w-100 py-2 px-3\" id=\"calendar-tab\" data-bs-toggle=\"tab\" data-bs-target=\"#calendar-view\" type=\"button\" onclick=\"renderCalendarView()\">\u6708\u66c6\u6aa2\u8996 </button>\n              </li>\n              <li class=\"nav-item flex-fill text-center\">\n                <button class=\"nav-link w-100 py-2 px-3\" id=\"list-tab\" data-bs-toggle=\"tab\" data-bs-target=\"#list-view\" type=\"button\">\u9032\u5ea6\u5217\u8868 </button>\n              </li>\n              <li class=\"nav-item flex-fill text-center\" id=\"adminEntryBtn\" style=\"display:none;\">\n                <button class=\"nav-link w-100 py-2 px-3\" type=\"button\" onclick=\"openAdminPanel()\">\u5f8c\u53f0 </button>\n              </li>\n\n            </ul>\n          </div>\n\n          <div class=\"tab-content\">\n            <!-- \u6708\u66c6\u8996\u5716  -->\n            <div class=\"tab-pane fade show active\" id=\"calendar-view\">\n              <div id=\"calendarWrap\" style=\"position:relative;\">\n              <div class=\"cal-edge-zone left\" id=\"edgeLeft\"></div>\n              <div class=\"cal-edge-zone right\" id=\"edgeRight\"></div>\n              <div id=\"calendar\"></div>\n            </div>\n            </div>\n\n            <!-- \u5217\u8868\u8996\u5716  -->\n            <div class=\"tab-pane fade\" id=\"list-view\">\n              \n              <!-- \u7be9\u9078\u5de5\u5177\u5217  -->\n              <div class=\"filter-box mb-3\">\n                <div class=\"row g-2 align-items-center\">\n                  <div class=\"col-12 col-md-3\">\n                    <input type=\"text\" id=\"filterKeyword\" class=\"form-control form-control-sm\" placeholder=\"\u641c\u5c0b\u540d\u7a31  / \u6587\u6848 ...\" oninput=\"applyFilters()\" style=\"border-radius: 8px; min-height: 38px;\">\n                  </div>\n                  <div class=\"col-6 col-md-2\">\n                    <select id=\"filterLeader\" class=\"form-select form-select-sm\"></select>\n                  </div>\n                  <div class=\"col-6 col-md-2\">\n                    <select id=\"filterEditor\" class=\"form-select form-select-sm\"></select>\n                  </div>\n                  <div class=\"col-8 col-md-3\">\n                    <select id=\"filterCategory\" class=\"form-select form-select-sm\"></select>\n                  </div>\n                  <div class=\"col-4 col-md-2 text-end\">\n                    <button class=\"btn btn-sm btn-outline-secondary w-100 py-1\" onclick=\"resetFilters()\" style=\"font-size: 0.78rem; border-radius: 8px; min-height: 38px;\">\u91cd\u8a2d </button>\n                  </div>\n                </div>\n              </div>\n\n              <!-- \u96fb\u8166\u7248\u8868\u683c  -->\n              <div class=\"d-none d-md-block table-responsive\">\n                <table class=\"table table-hover align-middle small mb-0\">\n                  <thead class=\"table-light\">\n                    <tr>\n                      <th>\u7bc0\u76ee\u540d\u7a31  / \u985e\u5225 </th>\n                      <th>\u8ca0\u8cac\u4eba  / \u526a\u63a5\u5e2b </th>\n                      <th>IG \u7248\u672c </th>\n                      <th>TDM \u7248\u672c </th>\n                      <th>\u9023\u7d50 </th>\n                    </tr>\n                  </thead>\n                  <tbody id=\"tableBodyDesktop\">\n                    <tr><td colspan=\"5\" class=\"text-center text-muted py-4\">\u8cc7\u6599\u8f09\u5165\u4e2d ...</td></tr>\n                  </tbody>\n                </table>\n              </div>\n\n              <!-- \u624b\u6a5f\u7248\u5361\u7247\u5bb9\u5668  -->\n              <div class=\"d-md-none\" id=\"mobileCardsContainer\">\n                <div class=\"text-center text-muted py-4 small\">\u8cc7\u6599\u8f09\u5165\u4e2d ...</div>\n              </div>\n            </div>\n          </div>\n\n        </div>\n      </div>\n\n    </div>\n  </div>\n\n  <!-- \u9032\u5ea6\u66f4\u65b0  Modal -->\n  <div class=\"modal fade\" id=\"updateModal\" tabindex=\"-1\">\n    <div class=\"modal-dialog modal-dialog-centered\">\n      <div class=\"modal-content border-0 p-2\" style=\"box-shadow: 0 20px 25px -5px rgba(0,0,0,0.15);\">\n        <div class=\"modal-header border-0 pb-0\">\n          <div>\n            <h6 class=\"modal-title fw-bold\" id=\"modalTitle\">\u4fee\u6539\u5c08\u6848\u8cc7\u6599\u8207\u9032\u5ea6 </h6>\n            <small class=\"text-muted\" id=\"modalSubTitle\"></small>\n          </div>\n          <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"modal\"></button>\n        </div>\n        <div class=\"modal-body\">\n          <input type=\"hidden\" id=\"modalRowIndex\">\n          <input type=\"hidden\" id=\"modalVersionType\">\n          \n          <div class=\"row g-2 mb-2\">\n            <div class=\"col-6\">\n              <label class=\"form-label mb-1\">\u5c08\u6848\u8ca0\u8cac\u4eba </label>\n              <select id=\"modalLeader\" class=\"form-select form-select-sm\" style=\"border-radius: 8px; min-height: 38px;\"></select>\n            </div>\n            <div class=\"col-6\">\n              <label class=\"form-label mb-1\">\u526a\u63a5\u5e2b </label>\n              <select id=\"modalEditor\" class=\"form-select form-select-sm\" style=\"border-radius: 8px; min-height: 38px;\"></select>\n            </div>\n          </div>\n\n          <div class=\"mb-2\" id=\"modalCoverGroup\">\n            <label class=\"form-label mb-1\">\u5c01\u9762\u8a2d\u8a08</label>\n            <select id=\"modalCoverDesigner\" class=\"form-select form-select-sm\" style=\"border-radius: 8px; min-height: 38px;\"></select>\n          </div>\n          <div class=\"mb-2\" id=\"modalNormalDateGroup\">\n            <label class=\"form-label mb-1\">IG \u7248\u9810\u8a08\u4e0a\u67b6\u65e5\uff08\u7559\u7a7a\u5373\u4e0d\u767c\u4f48\uff09</label>\n            <input type=\"date\" id=\"modalNormalDate\" class=\"form-control form-control-sm\" style=\"border-radius: 8px; min-height: 38px;\">\n          </div>\n          <div class=\"mb-2\" id=\"modalTdmDateGroup\" style=\"display: none;\">\n            <label class=\"form-label mb-1\">TDM \u7248\u9810\u8a08\u4ea4\u7247\u65e5 </label>\n            <input type=\"date\" id=\"modalTdmDate\" class=\"form-control form-control-sm\" style=\"border-radius: 8px; min-height: 38px;\">\n          </div>\n\n          <div class=\"mb-3\">\n            <label class=\"form-label mb-1\">\u7576\u524d\u9032\u5ea6\u9078\u9805 </label>\n            <select id=\"modalStatus\" class=\"form-select form-select-sm\" style=\"border-radius: 8px; min-height: 40px;\" onchange=\"clearDateIfUnpublished(this.value); toggleCoverFields(this.value)\">\n              <option value=\"\u5f85\u526a\u63a5\">\u5f85\u526a\u63a5</option>\n              <option value=\"\u526a\u63a5\u4e2d\">\u526a\u63a5\u4e2d</option>\n              <option value=\"\u5be9\u6838\u4fee\u7247\u4e2d\">\u5be9\u6838\u4fee\u7247\u4e2d</option>\n              <option value=\"\u5f85\u767c\u4f48\">\u5f85\u767c\u4f48</option>\n              <option value=\"\u5df2\u4e0a\u67b6\">\u5df2\u4e0a\u67b6</option>\n              <option value=\"\u4e0d\u767c\u4f48\">\u4e0d\u767c\u4f48</option>\n            </select>\n          </div>\n          <div class=\"mb-3\">\n            <label class=\"form-label mb-1\">\u6587\u6848 </label>\n            <textarea id=\"modalNotes\" class=\"form-control form-control-sm\" rows=\"3\" placeholder=\"\u8a3b\u8a18\u6700\u65b0\u9032\u5ea6 ...\" style=\"border-radius: 8px;\"></textarea>\n          </div>\n          <div class=\"mb-2\">\n            <label class=\"form-label mb-1\">\u5f71\u7247\u9023\u7d50</label>\n            <input type=\"url\" id=\"modalDriveUrl\" class=\"form-control form-control-sm\" placeholder=\"https://drive.google.com/...\" style=\"border-radius: 8px; min-height: 38px;\">\n          </div>\n          <div id=\"modalDriveLink\"></div>\n          <div class=\"mb-2\" id=\"modalCoverUrlGroup\">\n            <label class=\"form-label mb-1\">\u5c01\u9762\u9023\u7d50</label>\n            <input type=\"text\" id=\"modalCoverUrl\" class=\"form-control form-control-sm\" placeholder=\"https://drive.google.com/...\" style=\"border-radius: 8px; min-height: 38px;\">\n            <div id=\"modalCoverLink\" class=\"mt-2\"></div>\n          </div>\n        </div>\n        <div class=\"modal-footer border-0 pt-0\">\n          <button type=\"button\" class=\"btn btn-light py-2 w-100 mb-2 d-md-none\" data-bs-dismiss=\"modal\" style=\"border-radius: 8px;\">\u53d6\u6d88 </button>\n          <button type=\"button\" class=\"btn btn-primary py-2 w-100\" id=\"saveProgressBtn\" onclick=\"saveProgress()\" style=\"border-radius: 8px; min-height: 42px;\">\u5132\u5b58\u8b8a\u66f4 </button>\n        </div>\n      </div>\n    </div>\n  </div>\n\n\n  <div id=\"adminPanel\" class=\"container-fluid px-2 px-md-3 pb-5\" style=\"display:none;\">\n    <div class=\"card p-3 p-md-4\">\n      <div class=\"admin-header\">\n        <div>\n          <h5 class=\"admin-title\">\u5f8c\u53f0\u7ba1\u7406</h5>\n          <p class=\"admin-subtitle\">\u5c08\u6848\u3001\u6210\u54e1\u3001\u985e\u5225\u8207\u7d00\u9304\u7ba1\u7406</p>\n        </div>\n\n      </div>\n\n      <!-- \u4eca\u65e5\u51fa\u7247 -->\n      <div id=\"todayRelease\" style=\"display:none; margin-bottom:14px;\"></div>\n\n      <!-- \u7d71\u8a08\u6458\u8981 -->\n      <div class=\"admin-stats\" id=\"adminStats\"></div>\n\n      <!-- \u5206\u9801\u6a19\u7c64 -->\n      <div class=\"d-flex flex-wrap gap-1 mb-3 admin-tabs\" id=\"adminTabs\">\n        <button class=\"btn btn-sm btn-dark\" data-admin-tab=\"projects\" onclick=\"switchAdminTab('projects')\">\u5c08\u6848</button>\n        <button class=\"btn btn-sm btn-outline-dark\" data-admin-tab=\"revision\" onclick=\"switchAdminTab('revision')\">\u4fee\u8a02\u7d00\u9304</button>\n        <button class=\"btn btn-sm btn-outline-dark\" data-admin-tab=\"login\" onclick=\"switchAdminTab('login')\">\u767b\u5165\u7d00\u9304</button>\n        <button class=\"btn btn-sm btn-outline-dark\" data-admin-tab=\"manager\" onclick=\"switchAdminTab('manager')\">\u8ca0\u8cac\u4eba</button>\n        <button class=\"btn btn-sm btn-outline-dark\" data-admin-tab=\"member\" onclick=\"switchAdminTab('member')\">\u6210\u54e1</button>\n        <button class=\"btn btn-sm btn-outline-dark\" data-admin-tab=\"category\" onclick=\"switchAdminTab('category')\">\u985e\u5225</button>\n      </div>\n\n      <!-- \u5c08\u6848\u6aa2\u8996 -->\n      <div id=\"adminProjectsView\">\n        <div class=\"admin-search-bar\">\n          <input type=\"text\" id=\"adminSearchKeyword\" class=\"form-control form-control-sm\" placeholder=\"\u641c\u5c0b\u7bc0\u76ee\u540d\u7a31\u3001\u985e\u5225\u3001\u8ca0\u8cac\u4eba...\" oninput=\"renderAdminTable()\">\n        </div>\n        <div class=\"admin-desktop-only table-responsive\">\n          <table class=\"table table-sm align-middle mb-0\">\n            <thead class=\"table-light\">\n              <tr>\n                <th>\u7bc0\u76ee</th>\n                <th>\u8ca0\u8cac\u4eba / \u526a\u63a5</th>\n                <th>IG \u9032\u5ea6</th>\n                <th>TDM</th>\n                <th class=\"text-end\">\u64cd\u4f5c</th>\n              </tr>\n            </thead>\n            <tbody id=\"adminTableBody\"></tbody>\n          </table>\n        </div>\n        <div class=\"admin-mobile-only\" id=\"adminProjectCards\"></div>\n      </div>\n\n      <!-- \u5176\u4ed6\u5de5\u4f5c\u8868\u6aa2\u8996 -->\n      <div id=\"adminSheetView\" style=\"display:none;\">\n        <div class=\"d-flex justify-content-between align-items-center mb-2\">\n          <small class=\"text-muted\" id=\"adminSheetHint\"></small>\n          <button class=\"btn btn-sm btn-primary\" id=\"adminAddRowBtn\" class=\"btn btn-sm btn-admin-primary\" onclick=\"openSheetRow()\">+ \u65b0\u589e\u4e00\u5217</button>\n        </div>\n        <div class=\"table-responsive\" id=\"adminSheetTable\"></div>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"modal fade\" id=\"adminEditModal\" tabindex=\"-1\">\n    <div class=\"modal-dialog modal-dialog-centered modal-lg\">\n      <div class=\"modal-content border-0 p-2\">\n        <div class=\"modal-header border-0 pb-0\"><h6 class=\"modal-title fw-bold\" style=\"font-size:1.05rem;\">\u7de8\u8f2f\u5c08\u6848</h6><button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"modal\"></button></div>\n        <div class=\"modal-body\">\n          <input type=\"hidden\" id=\"adminRowIndex\">\n          <div class=\"row g-2\">\n            <div class=\"col-12\"><label class=\"form-label mb-1\">\u7bc0\u76ee\u540d\u7a31 </label><input id=\"adminTitle\" class=\"form-control form-control-sm\"></div>\n            <div class=\"col-md-6\"><label class=\"form-label mb-1\">\u985e\u5225 </label><select id=\"adminCategory\" class=\"form-select form-select-sm\"></select></div>\n            <div class=\"col-md-6\"><label class=\"form-label mb-1\">\u5f71\u7247\u9023\u7d50 </label><input id=\"adminDrive\" class=\"form-control form-control-sm\"></div>\n            <div class=\"col-md-6\"><label class=\"form-label mb-1\">\u5c01\u9762\u9023\u7d50 </label><input id=\"adminCoverUrl\" class=\"form-control form-control-sm\"></div>\n            <div class=\"col-md-6\"><label class=\"form-label mb-1\">\u8ca0\u8cac\u4eba </label><select id=\"adminLeader\" class=\"form-select form-select-sm\"></select></div>\n            <div class=\"col-md-6\"><label class=\"form-label mb-1\">\u526a\u63a5\u5e2b </label><select id=\"adminEditor\" class=\"form-select form-select-sm\"></select></div>\n            <div class=\"col-md-6\"><label class=\"form-label mb-1\">\u5c01\u9762\u8a2d\u8a08 </label><select id=\"adminCoverDesigner\" class=\"form-select form-select-sm\"></select></div>\n\n            <div class=\"col-md-4\"><label class=\"form-label mb-1\">IG \u9032\u5ea6 </label><select id=\"adminNormalStatus\" class=\"form-select form-select-sm\" onchange=\"if(this.value==='\u4e0d\u767c\u4f48') document.getElementById('adminNormalDate').value=''; toggleCoverFields(this.value)\"><option>\u5f85\u526a\u63a5</option><option>\u526a\u63a5\u4e2d</option><option>\u5be9\u6838\u4fee\u7247\u4e2d</option><option>\u5f85\u767c\u4f48</option><option>\u5f85\u4e0a\u67b6</option><option>\u5df2\u4e0a\u67b6</option><option>\u4e0d\u767c\u4f48</option></select></div>\n            <div class=\"col-md-4\"><label class=\"form-label mb-1\">IG \u4e0a\u67b6\u65e5 </label><input type=\"date\" id=\"adminNormalDate\" class=\"form-control form-control-sm\"></div>\n            <div class=\"col-md-4\"><label class=\"form-label mb-1\">\u9700\u8981  TDM</label><select id=\"adminNeedTdm\" class=\"form-select form-select-sm\"><option value=\"\u662f\">\u662f</option><option value=\"\u5426\">\u5426</option></select></div>\n            <div class=\"col-md-6\"><label class=\"form-label mb-1\">TDM \u9032\u5ea6 </label><select id=\"adminTdmStatus\" class=\"form-select form-select-sm\" onchange=\"if(this.value==='\u4e0d\u767c\u4f48') document.getElementById('adminTdmDate').value=''\"><option>\u5f85\u526a\u63a5</option><option>\u526a\u63a5\u4e2d</option><option>\u5be9\u6838\u4fee\u7247\u4e2d</option><option>\u5f85\u767c\u4f48</option><option>\u5f85\u4e0a\u67b6</option><option>\u5df2\u4e0a\u67b6</option><option>\u4e0d\u767c\u4f48</option><option>\u4e0d\u9700\u8981</option></select></div>\n            <div class=\"col-md-6\"><label class=\"form-label mb-1\">TDM \u4ea4\u7247\u65e5 </label><input type=\"date\" id=\"adminTdmDate\" class=\"form-control form-control-sm\"></div>\n            <div class=\"col-12\"><label class=\"form-label mb-1\">\u6587\u6848 </label><textarea id=\"adminNotes\" class=\"form-control form-control-sm\" rows=\"2\"></textarea></div>\n          </div>\n        </div>\n        <div class=\"modal-footer border-0 pt-0\"><button class=\"btn btn-primary w-100 py-2\" style=\"border-radius:8px; font-weight:600;\" onclick=\"saveAdminEdit()\">\u5132\u5b58\u8b8a\u66f4</button></div>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"modal fade\" id=\"sheetRowModal\" tabindex=\"-1\">\n    <div class=\"modal-dialog modal-dialog-centered\">\n      <div class=\"modal-content border-0 p-2\">\n        <div class=\"modal-header border-0\"><h6 class=\"modal-title fw-bold\" id=\"sheetRowTitle\">\u7de8\u8f2f\u5217 </h6><button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"modal\"></button></div>\n        <div class=\"modal-body\" id=\"sheetRowFields\"></div>\n        <div class=\"modal-footer border-0\"><button class=\"btn btn-primary w-100\" onclick=\"saveSheetRow()\">\u5132\u5b58 </button></div>\n      </div>\n    </div>\n  </div>\n\n  \n  \n\n\n\n  <div id=\"activityDrawerOverlay\" onclick=\"closeActivityDrawer()\"></div>\n  <div id=\"activityDrawer\">\n    <div class=\"d-flex justify-content-between align-items-center mb-3\">\n      <h5 class=\"mb-0 fw-bold\">\u62cd\u651d\u6d3b\u52d5</h5>\n      <button type=\"button\" class=\"btn-close\" onclick=\"closeActivityDrawer()\"></button>\n    </div>\n    <div id=\"activityDrawerContent\"></div>\n  </div>\n\n  <div id=\"profilePanel\" class=\"container-fluid px-2 px-md-3\" style=\"display:none;\">\n    <div class=\"act-page me-page\">\n      <div class=\"me-card\">\n        <div class=\"me-avatar\" id=\"profileAvatar\">\u6211</div>\n        <div>\n          <div class=\"me-name\" id=\"profileName\">\u2014</div>\n          <div class=\"me-email\" id=\"profileEmail\"></div>\n        </div>\n      </div>\n      <div class=\"me-scroll\">\n      <div class=\"me-section\" id=\"profileDesignSection\" style=\"display:none;\">\n        <div class=\"me-title me-fold\" onclick=\"toggleMeSection(this)\">\u8a2d\u8a08\u5de5\u4f5c <span>\u25b8</span></div>\n        <div class=\"me-body\" id=\"profileDesign\"></div>\n      </div>\n      <div class=\"me-section\">\n        <div class=\"me-title me-fold\" onclick=\"toggleMeSection(this)\">\u6211\u7684\u62cd\u651d <span>\u25b8</span></div>\n        <div class=\"me-body\" id=\"profileActivities\"></div>\n      </div>\n      <div class=\"me-section\">\n        <div class=\"me-title me-fold\" onclick=\"toggleMeSection(this)\">\u6211\u7684\u516c\u5047 <span>\u25b8</span></div>\n        <div class=\"me-body\" id=\"profileLeave\"></div>\n      </div>\n      <div class=\"me-section\">\n        <div class=\"me-title me-fold\" onclick=\"toggleMeSection(this)\">\u6211\u7684\u5c08\u6848 <span>\u25b8</span></div>\n        <div class=\"me-body\" id=\"profileProjects\"></div>\n      </div>\n      </div>\n      <div class=\"me-actions\">\n        <button type=\"button\" class=\"me-logout\" onclick=\"openRedBlue()\" style=\"background:#10243f;color:#fff;border-color:#10243f;\">\u7b2c\u516b\u5c46\u7d05\u85cd\u821e\u53f0</button>\n        <button type=\"button\" class=\"me-logout\" onclick=\"logoutUser()\">\u767b\u51fa</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- \u62cd\u651d\u6d3b\u52d5\u9762\u677f\uff08\u50c5 Admin\uff09 -->\n  <div id=\"activityPanel\" class=\"container-fluid px-2 px-md-3 pb-5\" style=\"display:none;\">\n    <div class=\"act-page\">\n      <div class=\"act-top\">\n        <div>\n          <div class=\"act-page-title\">\u62cd\u651d\u6d3b\u52d5</div>\n          <div class=\"act-page-sub\">\u4e00\u500b\u6d3b\u52d5\u53ef\u6709\u591a\u500b\u6642\u6bb5</div>\n        </div>\n        <button type=\"button\" class=\"act-add\" onclick=\"openActivityForm()\">\uff0b \u65b0\u589e</button>\n      </div>\n      <div class=\"act-tabs\">\n        <button type=\"button\" class=\"act-tab active\" id=\"actTabList\" onclick=\"showActivityMode('list')\">\u5217\u8868</button>\n        <button type=\"button\" class=\"act-tab\" id=\"actTabCal\" onclick=\"showActivityMode('calendar')\">\u6708\u66c6</button>\n      </div>\n      <div id=\"activityList\"></div>\n      <div id=\"activityCalendar\" style=\"display:none;\"></div>\n    </div>\n  </div>\n\n  <!-- \u62cd\u651d\u6d3b\u52d5\u7de8\u8f2f Modal -->\n  <div class=\"modal fade\" id=\"activityModal\" tabindex=\"-1\">\n    <div class=\"modal-dialog modal-lg modal-dialog-scrollable\">\n      <div class=\"modal-content\">\n        <div class=\"modal-header\">\n          <h5 class=\"modal-title\" id=\"activityModalTitle\">\u65b0\u589e\u62cd\u651d\u6d3b\u52d5</h5>\n          <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"modal\"></button>\n        </div>\n        <div class=\"modal-body\">\n          <input type=\"hidden\" id=\"actRowIndex\">\n          <div class=\"mb-3\">\n            <label class=\"form-label\">\u9805\u76ee</label>\n            <input type=\"text\" class=\"form-control\" id=\"actItem\" placeholder=\"\u5fb7\u80b2\u8655\">\n          </div>\n          <div class=\"mb-3\">\n            <label class=\"form-label\">\u540d\u7a31</label>\n            <input type=\"text\" class=\"form-control\" id=\"actName\" placeholder=\"\u9060\u884c\u6d3b\u52d5\">\n          </div>\n          <div class=\"mb-3\">\n            <label class=\"form-label\">\u5099\u8a3b</label>\n            <textarea class=\"form-control\" id=\"actNotes\" rows=\"3\" placeholder=\"\u5099\u8a3b\"></textarea>\n          </div>\n          <hr>\n          <div class=\"d-flex justify-content-between align-items-center mb-2\">\n            <label class=\"form-label mb-0\">\u6642\u6bb5\u5217\u8868</label>\n            <button type=\"button\" class=\"btn btn-sm btn-outline-primary\" onclick=\"addSlot()\">\uff0b \u65b0\u589e\u6642\u6bb5</button>\n          </div>\n          <div id=\"slotsContainer\"></div>\n        </div>\n        <div class=\"modal-footer\">\n          <button type=\"button\" class=\"btn btn-secondary\" data-bs-dismiss=\"modal\">\u53d6\u6d88</button>\n          <button type=\"button\" class=\"btn btn-dark\" onclick=\"saveActivityForm()\">\u5132\u5b58</button>\n        </div>\n      </div>\n    </div>\n  </div>\n\n  <!-- \u624b\u6a5f\u5e95\u90e8\u5c0e\u89bd -->\n  <nav class=\"bottom-nav\" id=\"bottomNav\">\n    <div class=\"bottom-nav-inner\">\n      <button type=\"button\" class=\"bottom-nav-btn active\" data-view=\"calendar\" onclick=\"switchMobileView('calendar')\">\n        <span class=\"nav-icon\"><svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/></svg></span>\n        <span>\u6708\u66c6</span>\n      </button>\n      <button type=\"button\" class=\"bottom-nav-btn\" data-view=\"list\" onclick=\"switchMobileView('list')\">\n        <span class=\"nav-icon\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01\"/></svg></span>\n        <span>\u9032\u5ea6</span>\n      </button>\n      <button type=\"button\" class=\"bottom-nav-btn\" data-view=\"activity\" id=\"bottomActivityBtn\" onclick=\"switchMobileView('activity')\">\n        <span class=\"nav-icon\"><svg viewBox=\"0 0 24 24\"><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/></svg></span>\n        <span>\u62cd\u651d\u6d3b\u52d5</span>\n      </button>\n      <button type=\"button\" class=\"bottom-nav-btn\" data-view=\"profile\" onclick=\"switchMobileView('profile')\">\n        <span class=\"nav-icon\"><svg viewBox=\"0 0 24 24\"><path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/></svg></span>\n        <span>\u6211\u7684</span>\n      </button>\n      <button type=\"button\" class=\"bottom-nav-btn\" data-view=\"admin\" id=\"bottomAdminBtn\" style=\"display:none;\" onclick=\"switchMobileView('admin')\">\n        <span class=\"nav-icon\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z\"/></svg></span>\n        <span>\u5f8c\u53f0</span>\n      </button>\n    </div>\n  </nav>";
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwb3BYfL_OAtOshuJVL93fs0XvgV1mXGnL7VWtdPh7CxBJYs31h_ZjBDYD89DD7NwGS/exec";
    function callAppsScript(action, payload) {
      return new Promise(function(resolve, reject) {
        var cb = "cb" + Date.now() + Math.floor(Math.random() * 100000);
        var script = document.createElement("script");
        var timer = setTimeout(function() {
          cleanup();
          reject(new Error("連線逾時"));
        }, 20000);
        function cleanup() {
          clearTimeout(timer);
          try { delete window[cb]; } catch (e) {}
          if (script.parentNode) script.parentNode.removeChild(script);
        }
        window[cb] = function(data) {
          cleanup();
          resolve(data);
        };
        script.onerror = function() {
          cleanup();
          reject(new Error("連線失敗"));
        };
        var session = readLoginSession() || {};
        if (payload && session.token) payload.token = session.token;
        var url = APPS_SCRIPT_URL + "?action=" + encodeURIComponent(action) + "&callback=" + cb;
        if (session.token) url += "&token=" + encodeURIComponent(session.token);
        if (payload != null) url += "&payload=" + encodeURIComponent(JSON.stringify(payload));
        script.src = url;
        document.body.appendChild(script);
      });
    }

    let updateModal;
    let adminEditModal;
    let sheetRowModal;
    let currentUserIsAdmin = false;
    let adminSheetKey = "projects";
    let adminSheetCache = null;
    let editingSheetRow = 0;
    let calendar;
    let choicesInstances = {};
    let globalProjectsData = [];
    let managersList = [];
    let membersList = [];
    let designersList = [];

    const statusConfig = {
      '待剪接':     { class: 'status-todo' },
      '剪接中':     { class: 'status-doing' },
      '審核修片中': { class: 'status-review' },
      '待發佈':     { class: 'status-publish' },
      '已上架':     { class: 'status-done' },
      '待上架':     { class: 'status-publish' },
      '不發佈':     { class: 'status-skip' }
    };

    const statusShortMap = {
      '待剪接':     '待',
      '剪接中':     '剪',
      '審核修片中': '審',
      '待發佈':     '發',
      '已上架':     '完',
      '待上架':     '架',
      '不發佈':     '不'
    };

    function getCategoryColor(category) {
      var raw = (category || '').trim();
      var key = raw.replace(/\s+/g, '');  // 移除所有空格再比對

      // 精確匹配優先
      switch (raw) {
        case '小城遊記':       return 'rgb(14, 116, 144)';
        case '培正 Talkshow':
        case '年少有你':
        case '走進中華大觀園': return 'rgb(204, 2, 25)';
        case '紅藍檔案':       return 'rgb(1, 87, 251)';
        case '校園我 say':
        case '校園我say':     return 'rgb(100, 116, 139)';
        case '案件重演':       return 'rgb(135, 62, 35)';
        case '動力「培」FUN':
        case '動力 「 培 」 FUN':
        case '動力「培」FUN': return 'rgb(73, 163, 67)';
        case '講呢 D':
        case '講呢D':          return 'rgb(16, 185, 129)';
        case '1分鐘就有60秒過去':
        case '1分鐘就有 60秒過去': return 'rgb(245, 158, 11)';
      }

      // 去掉空格再匹配一次
      switch (key) {
        case '小城遊記':       return 'rgb(14, 116, 144)';
        case '培正Talkshow':
        case '年少有你':
        case '走進中華大觀園': return 'rgb(204, 2, 25)';
        case '紅藍檔案':       return 'rgb(1, 87, 251)';
        case '校園我say':     return 'rgb(100, 116, 139)';
        case '案件重演':       return 'rgb(135, 62, 35)';
        case '動力「培」FUN': return 'rgb(73, 163, 67)';
        case '講呢D':          return 'rgb(16, 185, 129)';
        case '1分鐘就有60秒過去': return 'rgb(245, 158, 11)';
      }

      return 'rgb(48, 45, 44)';  // 預設深灰
    }

    // ===== 載入狀態管理 =====
    var pendingLoads = 0;
    var loadStarted = false;

    function startLoading(message) {
      pendingLoads++;
      var overlay = document.getElementById('loadingOverlay');
      if (overlay) overlay.classList.remove('hidden');
      var statusEl = document.getElementById('loadingStatus');
      if (statusEl && message) statusEl.innerText = message;
      document.body.style.pointerEvents = 'none';
      document.body.style.overflow = 'hidden';
    }

    function finishLoading() {
      if (!isLoggedIn) return;
      pendingLoads = Math.max(0, pendingLoads - 1);
      if (pendingLoads <= 0) {
        var overlay = document.getElementById('loadingOverlay');
        if (overlay) overlay.classList.add('hidden');
        document.body.style.pointerEvents = '';
        document.body.style.overflow = '';
      }
    }

    function setLoadingStatus(message) {
      var statusEl = document.getElementById('loadingStatus');
      if (statusEl) statusEl.innerText = message;
    }

    document.addEventListener('DOMContentLoaded', function() {
      updateModal = new bootstrap.Modal(document.getElementById('updateModal'));
      adminEditModal = new bootstrap.Modal(document.getElementById('adminEditModal'));
      sheetRowModal = new bootstrap.Modal(document.getElementById('sheetRowModal'));

      initCalendar();
      requireLogin();
    });


    // ===== Google 登入 =====
    var googleUser = null;
    function handleGoogleLogin() {
      if (!window.google || !google.accounts) {
        alert("Google 登入服務尚未載入，請稍後再試");
        return;
      }
      if (googleUser) {
        if (confirm("要登出並切換帳號嗎？")) {
          google.accounts.id.disableAutoSelect();
          googleUser = null;
          document.getElementById("currentUserDisplay").innerText = "點擊登入";
        }
        return;
      }
      var btnDiv = document.getElementById("googleBtnContainer");
      if (!btnDiv) {
        btnDiv = document.createElement("div");
        btnDiv.id = "googleBtnContainer";
        btnDiv.style.cssText = "position:fixed;top:70px;right:16px;z-index:9999;background:#fff;padding:8px;border-radius:8px;box-shadow:0 2px 10px rgba(0,0,0,.15);";
        document.body.appendChild(btnDiv);
      }
      btnDiv.innerHTML = "";
      google.accounts.id.initialize({
        client_id: "842172643393-rgaomajla5lpv6013m2rrk3taurvc5c6.apps.googleusercontent.com",
        callback: function(resp) {
          handleCredentialResponse(resp);
          if (btnDiv) btnDiv.remove();
        },
        auto_select: false
      });
      google.accounts.id.renderButton(btnDiv, {
        theme: "outline",
        size: "large",
        text: "signin_with"
      });
    }

    function handleCredentialResponse(response) {
      // 解碼 JWT 取得使用者資訊（簡易版）
      var base64 = response.credential.split('.')[1];
      var json = JSON.parse(atob(base64.replace(/-/g, '+').replace(/_/g, '/')));
      googleUser = json;
      var name = json.name || json.email || "已登入";
      document.getElementById("currentUserDisplay").innerText = name || "已登入";
      console.log("Logged in:", json);
    }
    // 頁面載入時初始化
    window.addEventListener("load", function() {
      if (window.google && google.accounts) google.accounts.id.disableAutoSelect();
      if (window.google && google.accounts) {
        google.accounts.id.initialize({
          client_id: "842172643393-rgaomajla5lpv6013m2rrk3taurvc5c6.apps.googleusercontent.com",
          callback: handleCredentialResponse,
          auto_select: false,
          cancel_on_tap_outside: true,
          use_fedcm_for_prompt: false
        });
        google.accounts.id.disableAutoSelect();
      }
    });


    

    
    // 防止無痕模式卡住
    setTimeout(function() {
      var overlay = document.getElementById("loadingOverlay");
      if (overlay && !overlay.classList.contains("hidden")) {
        finishLoading();
      }
    }, 8000);


    var isLoggedIn = false;
    var googleAuthClient = null;
    var GOOGLE_CLIENT_ID = "842172643393-rgaomajla5lpv6013m2rrk3taurvc5c6.apps.googleusercontent.com";

    function setLoginMsg(text, isError) {
      var el = document.getElementById("loginMsg");
      if (!el) return;
      el.innerText = text;
      el.style.color = isError ? "#dc2626" : "#64748b";
    }

    function showBlankScreen() {
      document.body.classList.remove("app-ready");
      document.body.style.background = "#ffffff";
      var loading = document.getElementById("loadingOverlay");
      if (loading) loading.classList.add("hidden");
      ["adminPanel", "activityPanel", "profilePanel"].forEach(function(id) {
        var el = document.getElementById(id);
        if (el) el.style.display = "none";
      });
      var main = document.querySelector(".container-fluid.pb-5");
      if (main) main.style.visibility = "hidden";
      var header = document.querySelector(".app-header");
      if (header) header.style.visibility = "hidden";
      var nav = document.getElementById("bottomNav");
      if (nav) nav.style.visibility = "hidden";
    }

    function showAppChrome() {
      document.body.classList.add("app-ready");
      var main = document.querySelector(".container-fluid.pb-5");
      if (main) main.style.visibility = "";
      var header = document.querySelector(".app-header");
      if (header) header.style.visibility = "";
      var nav = document.getElementById("bottomNav");
      if (nav) nav.style.visibility = "";
    }

    function showLoginOverlay() {
      showBlankScreen();
      var ov = document.getElementById("loginOverlay");
      if (!ov) {
        ov = document.createElement("div");
        ov.id = "loginOverlay";
        ov.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,0.35);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;";
        ov.innerHTML = ''
          + '<div style="background:#ffffff;padding:48px 28px 36px;border-radius:20px;box-shadow:0 20px 60px rgba(0,0,0,0.15);text-align:center;max-width:400px;width:100%;position:relative;">'
          + '<button type="button" onclick="document.getElementById(\'loginOverlay\').style.display=\'none\'" style="position:absolute;top:12px;right:12px;width:32px;height:32px;border:none;background:#f3f4f6;border-radius:50%;cursor:pointer;font-size:18px;color:#374151;line-height:1;">×</button>'
          + '<div style="font-size:1.05rem;font-weight:700;color:#1f2937;margin-bottom:16px;">登入</div>'
          + '<div id="loginMsg" style="color:#64748b;margin-bottom:28px;font-size:0.95rem;min-height:1.2em;">使用 Google 帳號繼續</div>'
          + '<button type="button" id="manualLoginBtn" onclick="doGoogleLogin()" style="display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:10px 16px;background:#fff;color:#1f2937;border:1.5px solid #d1d5db;border-radius:999px;font-size:13px;font-weight:600;cursor:pointer;">'
          + '<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 12 24 12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.2-3.5 5.7-6.6 7.1l6.3 5.3C37.4 38.3 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>'
          + '使用 Google 繼續'
          + '</button>'
          + '</div>';
        document.body.appendChild(ov);
      }
      ov.style.display = "flex";
    }

    var LOGIN_KEY = "puiching_login";
    var LOGIN_DAYS = 7;

    function saveLoginSession(email, name, token) {
      try {
        var old = readLoginSession() || {};
        localStorage.setItem(LOGIN_KEY, JSON.stringify({
          email: email,
          name: name,
          token: token || old.token || "",
          expires: Date.now() + LOGIN_DAYS * 24 * 60 * 60 * 1000
        }));
      } catch (e) {}
    }

    function readLoginSession() {
      try {
        var raw = localStorage.getItem(LOGIN_KEY);
        if (!raw) return null;
        var data = JSON.parse(raw);
        if (!data || !data.email || !data.expires || Date.now() > data.expires) {
          localStorage.removeItem(LOGIN_KEY);
          return null;
        }
        return data;
      } catch (e) {
        return null;
      }
    }

    function refreshCabinet(email, name) {
      var session = readLoginSession() || {};
      var token = session.token || "";
      fetch(APPS_SCRIPT_URL + "?action=checkCabinet&token=" + encodeURIComponent(token) + "&email=" + encodeURIComponent(email || session.email || "") + "&name=" + encodeURIComponent(name || session.name || ""))
        .then(function(r) { return r.json(); })
        .then(function(res) {
          window.currentUserIsCabinet = !!(res && res.isCabinet);
          applyCabinetUI();
          if (!window.currentUserIsCabinet && !token) requestCabinetToken(email, name);
        }).catch(function() { applyCabinetUI(); });
    }

    function requestCabinetToken(email, name) {
      if (!window.google || !google.accounts || !google.accounts.oauth2) return;
      var client = google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: "openid email profile",
        callback: function(tokenResponse) {
          if (!tokenResponse || !tokenResponse.access_token) return;
          saveLoginSession(email || (readLoginSession() || {}).email, name || (readLoginSession() || {}).name, tokenResponse.access_token);
          refreshCabinet(email, name);
        }
      });
      client.requestAccessToken({ prompt: "" });
    }

    function applyCabinetUI() {
      currentUserIsAdmin = !!window.currentUserIsCabinet;
      ["adminEntryBtn", "bottomAdminBtn", "sideAdminBtn"].forEach(function(id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.style.display = currentUserIsAdmin ? (id.indexOf("bottom") === 0 ? "flex" : "") : "none";
      });
      var actBtn = document.getElementById("bottomActivityBtn");
      if (actBtn) actBtn.style.display = "flex";
      var sideAct = document.getElementById("sideActivityBtn");
      if (sideAct) sideAct.style.display = "";
      var leftAct = document.getElementById("leftActivityBtn");
      if (leftAct) { leftAct.classList.remove("d-none"); leftAct.style.display = "block"; }
      var addBtn = document.querySelector(".act-add");
      if (addBtn) addBtn.style.display = currentUserIsAdmin ? "" : "none";
    }


    function goNextAfterLogin() {
      try {
        var next = sessionStorage.getItem("puiching_next");
        if (!next || next.indexOf("https://puichingtv.top/") !== 0) return;
        if (next === "https://puichingtv.top/" || next === "https://puichingtv.top") return;
        sessionStorage.removeItem("puiching_next");
        location.href = next;
      } catch (e) {}
    }

    function applySavedLogin(session) {
      var display = document.getElementById("currentUserDisplay");
      if (display) display.innerText = session.name || session.email;
      refreshCabinet(session.email, session.name);
      var ov = document.getElementById("loginOverlay");
      if (ov) ov.style.display = "none";
      isLoggedIn = true;
      showAppChrome();
      refreshMemberFromSheet(session.email, session.name);
      recordLoginVisit(session.email, session.name);
      if (!loadStarted) startInitialLoad();
      goNextAfterLogin();
    }

    function refreshMemberFromSheet(email, fallbackName) {
      if (!email) return;
      fetch(APPS_SCRIPT_URL + "?action=checkMember&email=" + encodeURIComponent(email))
        .then(function(r) { return r.json(); })
        .then(function(res) {
          if (!res || !res.isMember) return;
          var memberName = res.name || fallbackName || email;
          var display = document.getElementById("currentUserDisplay");
          if (display) display.innerText = memberName;
          var saved = readLoginSession();
          if (saved) saveLoginSession(saved.email, memberName);
        })
        .catch(function() {});
    }

    function actorPayload(data) {
      var session = readLoginSession() || {};
      data = data || {};
      data.actorEmail = session.email || "";
      data.actorName = session.name || "";
      return data;
    }
    function toggleMeSection(titleEl) {
      var body = titleEl.nextElementSibling;
      if (!body) return;
      var open = body.classList.contains("open");
      body.classList.toggle("open", !open);
      var mark = titleEl.querySelector("span");
      if (mark) {
        mark.textContent = open ? "▸" : "▾";
        mark.style.transform = open ? "" : "rotate(90deg)";
      }
    }
    function playPanel(panel) {
      if (!panel) return;
      panel.style.animation = "none";
      panel.offsetHeight;
      panel.style.animation = "adminFadeIn 0.22s ease-out";
    }
    function recordLoginVisit(email, name) {
      if (!email) return;
      fetch(APPS_SCRIPT_URL + "?action=recordLogin&email=" + encodeURIComponent(email) + "&name=" + encodeURIComponent(name || ""))
        .catch(function() {});
    }

    function requireLogin() {
      var saved = readLoginSession();
      if (saved) {
        applySavedLogin(saved);
        return;
      }
      showLoginOverlay();
      if (!window.google || !google.accounts || !google.accounts.oauth2) {
        setTimeout(requireLogin, 400);
        return;
      }
      if (!googleAuthClient) {
        googleAuthClient = google.accounts.oauth2.initTokenClient({
          client_id: GOOGLE_CLIENT_ID,
          scope: "openid email profile",
          callback: function(tokenResponse) {
            if (!tokenResponse || tokenResponse.error || !tokenResponse.access_token) {
              setLoginMsg("登入已取消", true);
              return;
            }
            setLoginMsg("正在取得帳號...");
            fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
              headers: { Authorization: "Bearer " + tokenResponse.access_token }
            }).then(function(r) { return r.json(); }).then(function(info) {
              finishGoogleLogin(info.email, info.name, tokenResponse.access_token);
            }).catch(function() {
              setLoginMsg("無法取得帳號資料", true);
            });
          },
          error_callback: function() {
            setLoginMsg("登入視窗被擋住，請再按一次", true);
          }
        });
      }
    }

    function doGoogleLogin() {
      if (!window.google || !google.accounts || !google.accounts.oauth2) {
        setLoginMsg("Google 服務尚未載入，請重新整理", true);
        return;
      }
      if (!googleAuthClient) {
        requireLogin();
        setTimeout(function() {
          if (googleAuthClient) googleAuthClient.requestAccessToken({ prompt: "select_account" });
        }, 400);
        return;
      }
      googleAuthClient.requestAccessToken({ prompt: "select_account" });
    }

    function finishGoogleLogin(email, name, token) {
      email = (email || "").trim();
      if (!email) {
        setLoginMsg("無法取得 Email", true);
        return;
      }
      setLoginMsg("正在驗證權限...");
      fetch(APPS_SCRIPT_URL + "?action=checkMember&email=" + encodeURIComponent(email))
        .then(function(r) { return r.json(); })
        .then(function(res) {
          if (res && res.isMember) {
            var memberName = res.name || name || email;
            var display = document.getElementById("currentUserDisplay");
            if (display) display.innerText = memberName;
            var ov = document.getElementById("loginOverlay");
            if (ov) ov.style.display = "none";
            isLoggedIn = true;
            saveLoginSession(email, memberName, token);
            recordLoginVisit(email, memberName);
            refreshCabinet(email, memberName);
            showAppChrome();
            if (!loadStarted) startInitialLoad();
            goNextAfterLogin();
          } else {
            setLoginMsg("沒有權限：" + email + " 不在成員或內閣名單", true);
          }
        })
        .catch(function(err) {
          setLoginMsg("驗證失敗：" + err, true);
        });
    }

    function startInitialLoad() {
      if (loadStarted) return;
      loadStarted = true;
      setLoadingStatus('正在載入資料...');
      startLoading('正在載入資料...');
      fetch(APPS_SCRIPT_URL + "?action=getInitialData").then(function(r){ return r.json(); }).then(function(data) {
          // 類別
          if (data.categories) {
            initSearchableSelect('catSelect', data.categories, '', onCategoryChange);
            initSearchableSelect('filterCategory', data.categories, '所有節目', applyFilters);
            var titleEl = document.getElementById("titleInput");
            if (titleEl && !titleEl._bound) {
              titleEl.addEventListener("input", onTitleInput);
              titleEl._bound = true;
            }
          }
          // 成員
          if (data.members) {
            managersList = data.members;
            membersList = data.members;
            initSearchableSelect('leaderSelect', data.members, '未指定');
            initSearchableSelect('filterLeader', data.members, '所有負責人', applyFilters);
            initSearchableSelect('editorSelect', data.members, '未指定');
            initSearchableSelect('filterEditor', data.members, '所有剪接師', applyFilters);
          }
          if (data.designers) {
            designersList = data.designers;
            fillDesignerSelect("coverDesignerSelect", "");
          }
          // 專案（當月）
          if (data.projects) {
            globalProjectsData = data.projects;
            applyFilters();
            renderCalendarEvents(globalProjectsData);
          }
          // 帳號（已用 Google 登入顯示成員名字，這裡不要覆蓋）
          if (!isLoggedIn && data.login) {
            var displayEl = document.getElementById("currentUserDisplay");
            if (displayEl) displayEl.innerText = "訪客";
          }
          // 後台權限
          if (data.admin) {
            currentUserIsAdmin = !!window.currentUserIsCabinet;
            var btn = document.getElementById("adminEntryBtn");
            if (btn) btn.style.display = currentUserIsAdmin ? "" : "none";
            var bottomBtn = document.getElementById("bottomAdminBtn");
            if (bottomBtn) bottomBtn.style.display = currentUserIsAdmin ? "flex" : "none";
            var actBtn = document.getElementById("bottomActivityBtn");
            if (actBtn) actBtn.style.display = "flex";
            var leftAct = document.getElementById("leftActivityBtn");
            if (leftAct) { leftAct.classList.remove("d-none"); leftAct.style.display = "block"; }
            var ham = document.getElementById("hamburgerBtn");
            if (ham) ham.classList.remove("d-none");
            var sideAdm = document.getElementById("sideAdminBtn");
            var sideAct = document.getElementById("sideActivityBtn");
            if (sideAdm) sideAdm.style.display = currentUserIsAdmin ? "" : "none";
            if (sideAct) sideAct.style.display = "";
          }
          // 拍攝活動資料（若為 Admin）
          if (data.activities) {
            activityData = data.activities;
          }
          if (data.adminNames) {
            window.adminNamesList = data.adminNames;
          }
          finishLoading();
        }).catch(function(err) {
          finishLoading();
          alert("載入失敗：" + err);
        });
    }

    function autoRecordLogin() {
      startLoading('正在取得帳號資訊...');
      google.script.run
        .withSuccessHandler(res => {
          const displayEl = document.getElementById("currentUserDisplay");
          const avatarEl = document.getElementById("userAvatar");
          if (res.success) {
            if (res.memberInfo && res.memberInfo !== "查無此帳號對應資料") {
              displayEl.innerText = res.memberInfo;
              
            } else {
              displayEl.innerText = "訪客";
              
            }
          } else {
            displayEl.innerText = "連線失敗";
            
          }
          setLoadingStatus('正在檢查後台權限...');
          refreshAdminButton();
          finishLoading();
        })
        .withFailureHandler(err => {
          const displayEl = document.getElementById("currentUserDisplay");
          const avatarEl = document.getElementById("userAvatar");
          displayEl.innerText = "無法取得";
          
          finishLoading();
        })
        .recordLogin();
    }


    function refreshAdminButton() {
      startLoading('正在檢查後台權限...');
      google.script.run
        .withSuccessHandler(function(res) {
          currentUserIsAdmin = !!window.currentUserIsCabinet;
          var btn = document.getElementById("adminEntryBtn");
          if (btn) btn.style.display = currentUserIsAdmin ? "" : "none";
          var bottomBtn = document.getElementById("bottomAdminBtn");
          if (bottomBtn) bottomBtn.style.display = currentUserIsAdmin ? "flex" : "none";
            var actBtn = document.getElementById("bottomActivityBtn");
            if (actBtn) actBtn.style.display = "flex";
            var leftAct = document.getElementById("leftActivityBtn");
            if (leftAct) { leftAct.classList.remove("d-none"); leftAct.style.display = "block"; }
            var ham = document.getElementById("hamburgerBtn");
            if (ham) ham.classList.remove("d-none");
            var sideAdm = document.getElementById("sideAdminBtn");
            var sideAct = document.getElementById("sideActivityBtn");
            if (sideAdm) sideAdm.style.display = currentUserIsAdmin ? "" : "none";
            if (sideAct) sideAct.style.display = "";
          finishLoading();
        })
        .withFailureHandler(function(err) {
          finishLoading();
        })
        .checkAdminAccess();
    }


    function switchAdminTab(key) {
      adminSheetKey = key;
      document.querySelectorAll("#adminTabs button").forEach(function(btn) {
        btn.className = "btn btn-sm " + (btn.getAttribute("data-admin-tab") === key ? "btn-dark" : "btn-outline-dark");
      });
      document.getElementById("adminProjectsView").style.display = key === "projects" ? "block" : "none";
      document.getElementById("adminSheetView").style.display = key === "projects" ? "none" : "block";

      // 控制 「 新增一列 」 按鈕顯示 （ 唯讀工作表隱藏 ） 
      var addBtn = document.getElementById("adminAddRowBtn");
      if (addBtn) {
        addBtn.style.display = (key === "revision" || key === "login") ? "none" : "";
      }

      if (key === "projects") renderAdminTable();
      else loadAdminSheet(key);
    }

    function escAdmin(value) {
      return String(value || "")
        .split("&").join("amp;")
        .split("<").join("lt;")
        .split(">").join("gt;")
        .split('"').join("quot;");
    }

    var adminPage = { key: "", offset: 0, loading: false, hasMore: false };
    function loadAdminSheet(key, append) {
      if (!append) {
        adminPage = { key: key, offset: 0, loading: true, hasMore: false };
        document.getElementById("adminSheetTable").innerHTML = '<div class="text-muted small py-3">讀取中 ...</div>';
      } else {
        if (adminPage.loading || !adminPage.hasMore) return;
        adminPage.loading = true;
      }
      callAppsScript("adminListSheet", { key: key, offset: append ? adminPage.offset : 0 }).then(function(res) {
        if (!res || !res.success) {
          document.getElementById("adminSheetTable").innerHTML = '<div class="text-danger small">' + escAdmin(res && res.message ? res.message : "讀取失敗") +'</div>';
          return;
        }
        if (append && adminSheetCache && adminSheetCache.rows) {
          adminSheetCache.rows = adminSheetCache.rows.concat(res.rows || []);
          adminSheetCache.headers = res.headers;
          adminSheetCache.readonly = res.readonly;
          res.rows = adminSheetCache.rows;
        }
        adminSheetCache = res;
        adminPage.offset = (res.nextOffset || 0);
        adminPage.hasMore = !!res.hasMore;
        adminPage.loading = false;
        var showAll = key === "manager" || key === "member" || key === "category";
        document.getElementById("adminSheetHint").innerText = showAll ? "已顯示全部 " + res.rows.length + " 項" : (res.hasMore ? "已顯示 " + res.rows.length + " / " + (res.total || res.rows.length) + " 項" : "已顯示全部 " + res.rows.length + " 項");

        var isReadonly = res.readonly === true;
        var actionHeader = isReadonly ? "" : "<th></th>";
        var head = "<tr>" + res.headers.map(function(h) { return "<th>" + escAdmin(h || "-") + "</th>"; }).join("") + actionHeader + "</tr>";

        var body = res.rows.map(function(row) {
          var cells = row.values.map(function(cell) { return "<td>" + escAdmin(cell) + "</td>"; }).join("");
          var actions = isReadonly ? "" : '<td class="text-nowrap"><button class="btn btn-sm btn-outline-dark me-1" onclick="openSheetRow(' + row.rowIndex +')">修改 </button><button class="btn btn-sm btn-outline-danger" onclick="deleteSheetRow(' + row.rowIndex +')">刪除 </button></td>';
          return "<tr>" + cells + actions + "</tr>";
        }).join("") || '<tr><td colspan="' + (res.headers.length + (isReadonly ? 0 : 1)) +'" class="text-muted">沒有資料 </td></tr>';

        var cards = res.rows.map(function(row) {
          var fields = res.headers.map(function(header, index) {
            return { label: header || ("欄" + (index + 1)), value: row.values[index] || "" };
          }).filter(function(f) { return String(f.value).trim(); });
          var title = fields.length ? fields[0] : { label: "第" + row.rowIndex + "列", value: "" };
          var rest = fields.slice(1, 5);
          var lines = rest.map(function(f) {
            var val = String(f.value);
            if (val.length > 80) val = val.slice(0, 80) + "…";
            return '<div class="admin-kv"><span>' + escAdmin(f.label) + '</span><b>' + escAdmin(val) + '</b></div>';
          }).join("");
          var actions = isReadonly ? "" : '<div class="admin-card-actions"><button type="button" onclick="openSheetRow(' + row.rowIndex +')">修改</button><button type="button" class="danger" onclick="deleteSheetRow(' + row.rowIndex +')">刪除</button></div>';
          return '<div class="admin-card"><div class="admin-card-title">' + escAdmin(title.value || title.label) + '</div>' + lines + actions + '</div>';
        }).join("") || '<div class="text-muted small">沒有資料 </div>';

        var pager = res.hasMore ? '<button type="button" class="btn btn-outline-dark w-100 mt-2" onclick="loadAdminSheet(\'' + key + '\', true)">下一頁</button>' : '';
        document.getElementById("adminSheetTable").innerHTML = 
          '<div class="admin-desktop-only"><table class="table table-sm align-middle"><thead class="table-light">' + head +'</thead><tbody>' + body +'</tbody></table></div>' +
          '<div class="admin-mobile-only">' + cards +'</div>' + pager;
      }).catch(function(err) {
        adminPage.loading = false;
        document.getElementById("adminSheetTable").innerHTML = '<div class="text-danger small">讀取失敗：' + escAdmin(err) + '</div>';
      });
    }

    function bindAdminScroll() {
      var panel = document.getElementById("adminPanel");
      if (!panel || panel._scrollBound) return;
      panel._scrollBound = true;
      panel.addEventListener("scroll", function() {
        if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 80) {
          loadAdminSheet(adminPage.key || adminSheetKey, true);
        }
      });
    }

    function openSheetRow(rowIndex) {
      editingSheetRow = rowIndex || 0;
      var headers = (adminSheetCache && adminSheetCache.headers) || ["內容"];
      var values = [];
      if (rowIndex && adminSheetCache) {
        var found = adminSheetCache.rows.find(function(row) { return row.rowIndex == rowIndex; });
        values = found ? found.values : [];
      }
      document.getElementById("sheetRowTitle").innerText = rowIndex ? "修改第" + rowIndex + " 列" : "新增一列";
      document.getElementById("sheetRowFields").innerHTML = headers.map(function(header, index) {
        return '<div class="mb-2"><label class="form-label mb-1">' + escAdmin(header || ("欄" + (index + 1))) + '</label><input class="form-control form-control-sm sheet-field" data-col="' + index +'" value="' + escAdmin(values[index] || "") + '"></div>';
      }).join("");
      sheetRowModal.show();
    }

    function saveSheetRow() {
      var values = Array.from(document.querySelectorAll(".sheet-field")).map(function(input) { return input.value; });
      callAppsScript("adminSaveSheetRow", { key: adminSheetKey, rowIndex: editingSheetRow, values: values }).then(function(res) {
        alert(res && res.message ? res.message : "完成");
        if (res && res.success) {
          sheetRowModal.hide();
          loadAdminSheet(adminSheetKey);
          if (adminSheetKey === "member" || adminSheetKey === "manager" || adminSheetKey === "category") loadDropdownOptions();
        }
      }).catch(function(err) { alert("儲存失敗：" + err); });
    }

    function deleteSheetRow(rowIndex) {
      if (!confirm("確定刪除第" + rowIndex + " 列 ？")) return;
      callAppsScript("adminDeleteSheetRow", { key: adminSheetKey, rowIndex: rowIndex }).then(function(res) {
        alert(res && res.message ? res.message : "完成");
        if (res && res.success) loadAdminSheet(adminSheetKey);
      }).catch(function(err) { alert("刪除失敗：" + err); });
    }

    function openAdminPanel() {
      if (!currentUserIsAdmin) { alert("只有內閣可以進入後台"); return; }
      closeProfilePanel();
      closeActivityPanel();
      var main = document.querySelector(".container-fluid.pb-5");
      if (main && main.id !== "adminPanel") main.style.display = "none";
      var panel = document.getElementById("adminPanel");
      panel.style.display = "block";
      panel.style.position = "fixed";
      panel.style.top = "60px";
      panel.style.left = "0";
      panel.style.right = "0";
      panel.style.bottom = "54px";
      panel.style.overflowY = "auto";
      panel.style.background = "#f8fafc";
      panel.style.zIndex = "1025";
      playPanel(panel);
      window.scrollTo(0, 0);
      switchAdminTab("projects");
    }

    function closeAdminPanel() {
      var panel = document.getElementById("adminPanel");
      if (panel) panel.style.display = "none";
      var main = document.querySelector(".container-fluid.pb-5");
      if (main && main.id !== "adminPanel" && main.id !== "activityPanel") main.style.display = "block";
      if (calendar) setTimeout(function() { calendar.updateSize(); }, 150);
    }

    function fillAdminSelect(id, items, value) {
      var el = document.getElementById(id);
      var list = items.slice();
      if (value && list.indexOf(value) === -1) list.unshift(value);
      el.innerHTML = list.map(function(item) { return '<option value="' + item +'">' + item +'</option>'; }).join("");
      el.value = value || "";
    }

    function getMonday(d) {
      var date = new Date(d);
      date.setHours(0, 0, 0, 0);
      var day = date.getDay();
      var diff = date.getDate() - day + (day === 0 ? -6 : 1);
      return new Date(date.setDate(diff));
    }

    function formatYMD(d) {
      var y = d.getFullYear();
      var m = String(d.getMonth() + 1).padStart(2, "0");
      var day = String(d.getDate()).padStart(2, "0");
      return y + "-" + m + "-" + day;
    }


    function renderTodayRelease(items) {
      var el = document.getElementById("todayRelease");
      if (!el) return;
      var today = formatYMD(new Date());
      var found = items.filter(function(i) {
        var nd = (i.normalTargetDate || "").substring(0, 10);
        var td = (i.tdmTargetDate || "").substring(0, 10);
        return nd === today || (i.needTdm === "是" && td === today);
      });
      if (!found.length) {
        el.style.display = "none";
        el.innerHTML = "";
        return;
      }
      var rows = found.map(function(item) {
        var kinds = [];
        if ((item.normalTargetDate || "").substring(0, 10) === today) kinds.push("IG");
        if (item.needTdm === "是" && (item.tdmTargetDate || "").substring(0, 10) === today) kinds.push("TDM");
        return '<div class="today-release-item" onclick="openAdminEdit(' + item.rowIndex + ')">'
          + '<div><strong>' + escAdmin(item.title) + '</strong>'
          + '<div class="small text-muted">' + kinds.join(" / ") + ' · ' + escAdmin(item.leader || "-") + '</div></div>'
          + getAdminBadge(kinds.indexOf("TDM") !== -1 ? item.tdmStatus : item.normalStatus)
          + '</div>';
      }).join("");
      el.innerHTML = '<div class="today-release-box"><div class="tr-title">今日出片</div>' + rows + '</div>';
      el.style.display = "block";
    }

    function renderAdminStats(items) {
      renderTodayRelease(items);
      var today = new Date();
      var thisMon = getMonday(today);

      var weeks = [];
      var accents = ["accent-blue", "accent-purple", "accent-green", "accent-amber"];
      for (var i = 0; i < 4; i++) {
        var d = new Date(thisMon);
        d.setDate(d.getDate() + i * 7);
        weeks.push({ date: d, accent: accents[i] });
      }

      var htmlStats = weeks.map(function(w) {
        var ymd = formatYMD(w.date);
        var found = items.filter(function(i) {
          return i.needTdm === "是" && (i.tdmTargetDate || "").substring(0, 10) === ymd;
        });
        var has = found.length > 0;
        var item = has ? found[0] : null;
        var title = has ? escAdmin(item.title || "有") : "未安排";
        var statusHtml = has ? getAdminBadge(item.tdmStatus) : '<span class="text-muted small">—</span>';
        var people = has
          ? '<div class="small text-muted mt-1">負責人：' + escAdmin(item.leader || "-") + '</div>'
            + '<div class="small text-muted">剪接：' + escAdmin(item.editor || "-") + '</div>'
          : '';
        var extra = found.length > 1 ? '<div class="small text-muted mt-1">共 ' + found.length + ' 條</div>' : '';
        var click = has ? ' onclick="openAdminEdit(' + item.rowIndex + ')" style="cursor:pointer;"' : '';
        return '<div class="admin-stat-card ' + w.accent + '"' + click + '>'
          + '<div class="label">' + ymd + '</div>'
          + '<div class="value" style="font-size:0.95rem; margin-top:6px;">' + title + '</div>'
          + '<div class="mt-2">' + statusHtml + '</div>'
          + people
          + extra
          + '</div>';
      }).join("");

      var el = document.getElementById("adminStats");
      if (el) el.innerHTML = htmlStats;
    }

    function getAdminBadge(status) {
      var cls = getBadgeClass(status);
      return '<span class="status-badge ' + cls + '">' + escAdmin(status || "-") + '</span>';
    }

    function renderAdminTable() {
      var keyword = (document.getElementById("adminSearchKeyword") || {}).value || "";
      keyword = keyword.toLowerCase().trim();
      var items = globalProjectsData.filter(function(item) {
        if (!keyword) return true;
        var hay = ((item.title || "") + " " + (item.category || "") + " " + (item.leader || "") + " " + (item.editor || "")).toLowerCase();
        return hay.indexOf(keyword) !== -1;
      });

      // 按 IG 發佈日由新到舊排序
      items.sort(function(a, b) {
        var da = (a.normalTargetDate || "").substring(0, 10);
        var db = (b.normalTargetDate || "").substring(0, 10);
        if (!da && !db) return 0;
        if (!da) return 1;
        if (!db) return -1;
        return db.localeCompare(da);
      });

      renderAdminStats(globalProjectsData);

      var body = document.getElementById("adminTableBody");
      var cards = document.getElementById("adminProjectCards");

      var rows = items.map(function(item) {
        var tdmText = item.needTdm === "是" ? getAdminBadge(item.tdmStatus) : '<span class="text-muted small">不需要</span>';
        return '<tr>'
          + '<td><div class="admin-project-title">' + escAdmin(item.title) + '</div><span class="admin-category-pill">' + escAdmin(item.category || "-") + '</span></td>'
          + '<td><div>' + escAdmin(item.leader || "-") + '</div><small class="text-muted">剪接：' + escAdmin(item.editor || "-") + '</small>' + (item.normalStatus === "不發佈" ? "" : "<div class=\"text-muted small\">封面：" + escAdmin(item.coverDesigner || "未指定") + "</div>") + '</td>'
          + '<td>' + getAdminBadge(item.normalStatus) + '<div class="text-muted small mt-1">' + escAdmin(item.normalTargetDate || "-") + '</div></td>'
          + '<td>' + tdmText + (item.needTdm === "是" ? '<div class="text-muted small mt-1">' + escAdmin(item.tdmTargetDate || "-") + '</div>' : '') + '</td>'
          + '<td class="text-end text-nowrap admin-action-btns"><button class="btn btn-sm btn-outline-secondary me-1" onclick="openAdminEdit(' + item.rowIndex + ')">編輯</button><button class="btn btn-sm btn-outline-danger" onclick="deleteAdminProject(' + item.rowIndex + ')">刪除</button></td>'
          + '</tr>';
      }).join("");
      body.innerHTML = rows || '<tr><td colspan="5" class="text-muted text-center py-3">沒有符合的專案</td></tr>';

      cards.innerHTML = items.map(function(item) {
        var tdmLine = item.needTdm === "是"
          ? '<div class="meta">TDM ' + getAdminBadge(item.tdmStatus) + ' / ' + escAdmin(item.tdmTargetDate || "-") + '</div>'
          : '<div class="meta">TDM 不需要</div>';
        return '<div class="admin-card">'
          + '<div class="d-flex justify-content-between align-items-start mb-2">'
          + '<div><div class="admin-project-title">' + escAdmin(item.title) + '</div><span class="admin-category-pill">' + escAdmin(item.category || "-") + '</span></div>'
          + '</div>'
          + '<div class="meta">負責人：' + escAdmin(item.leader || "-") + '</div>'
          + '<div class="meta">剪接：' + escAdmin(item.editor || "-") + '</div>'
          + '<div class="meta mb-1">IG ' + getAdminBadge(item.normalStatus) + ' / ' + escAdmin(item.normalTargetDate || "-") + '</div>'
          + tdmLine
          + '<div class="meta mb-2">文案：' + escAdmin(item.notes || "-") + '</div>'
          + '<div class="d-flex gap-2"><button class="btn btn-sm btn-outline-dark flex-fill" onclick="openAdminEdit(' + item.rowIndex + ')">修改</button><button class="btn btn-sm btn-outline-danger flex-fill" onclick="deleteAdminProject(' + item.rowIndex + ')">刪除</button></div>'
          + '</div>';
      }).join("") || '<div class="text-muted small text-center py-3">沒有符合的專案</div>';
    }

    function openAdminEdit(rowIndex) {
      var item = globalProjectsData.find(function(p) { return p.rowIndex == rowIndex; });
      if (!item) return;
      document.getElementById("adminRowIndex").value = item.rowIndex;
      document.getElementById("adminTitle").value = item.title || "";
      fillAdminSelect("adminCategory", Array.from(document.getElementById("catSelect").options).map(function(o) { return o.value; }).filter(Boolean), item.category);
      initSearchableSelect("adminLeader", managersList, "未指定");
      if (item.leader && choicesInstances["adminLeader"]) { try { choicesInstances["adminLeader"].setChoiceByValue(item.leader); } catch (e) {} }
      initSearchableSelect("adminEditor", membersList, "未指定");
      if (item.editor && choicesInstances["adminEditor"]) { try { choicesInstances["adminEditor"].setChoiceByValue(item.editor); } catch (e) {} }
      fillDesignerSelect("adminCoverDesigner", item.coverDesigner || "");
      document.getElementById("adminDrive").value = item.driveUrl || "";
      document.getElementById("adminNormalStatus").value = item.normalStatus || "待剪接";
      document.getElementById("adminNormalDate").value = item.normalTargetDate || "";
      document.getElementById("adminNeedTdm").value = item.needTdm === "是" ? "是" : "否";
      document.getElementById("adminTdmStatus").value = item.tdmStatus || "不需要";
      document.getElementById("adminTdmDate").value = item.tdmTargetDate || "";
      document.getElementById("adminNotes").value = item.notes || "";
      document.getElementById("adminCoverUrl").value = item.coverUrl || "";
      toggleCoverFields(item.normalStatus || "");
      adminEditModal.show();
    }

    function saveAdminEdit() {
      var payload = {
        rowIndex: document.getElementById("adminRowIndex").value,
        title: document.getElementById("adminTitle").value,
        category: document.getElementById("adminCategory").value,
        leader: document.getElementById("adminLeader").value,
        editor: document.getElementById("adminEditor").value,
        driveUrl: document.getElementById("adminDrive").value,
        normalStatus: document.getElementById("adminNormalStatus").value,
        normalTargetDate: document.getElementById("adminNormalStatus").value === "不發佈" ? "" : document.getElementById("adminNormalDate").value,
        needTdm: document.getElementById("adminNeedTdm").value,
        tdmStatus: document.getElementById("adminTdmStatus").value,
        tdmTargetDate: document.getElementById("adminTdmStatus").value === "不發佈" ? "" : document.getElementById("adminTdmDate").value,
        notes: document.getElementById("adminNotes").value,
        coverDesigner: selectedValue("adminCoverDesigner"),
        coverUrl: document.getElementById("adminCoverUrl").value
      };
      callAppsScript("adminUpdateProject", actorPayload(payload)).then(function(res) {
        alert(res.message);
        if (res.success) {
          adminEditModal.hide();
          loadData();
          setTimeout(renderAdminTable, 800);
        }
      }).catch(function(err) { alert("更新失敗：" + err); });
    }

    function deleteAdminProject(rowIndex) {
      var item = globalProjectsData.find(function(p) { return p.rowIndex == rowIndex; });
      if (!item || !confirm("確定刪除 「" + item.title + "」 ？")) return;
      callAppsScript("adminDeleteProject", { rowIndex: rowIndex }).then(function(res) {
        alert(res.message);
        if (res.success) {
          loadData();
          setTimeout(renderAdminTable, 800);
        }
      }).catch(function(err) { alert("刪除失敗：" + err); });
    }

    function toggleTdmDate(isChecked) {
      const group = document.getElementById('tdmDateGroup');
      const input = document.getElementById('tdmDateInput');
      group.style.display = isChecked ? 'block' : 'none';
      input.required = isChecked;
    }

    var loadedMonths = {};

    function fitChipText(el) {
      var full = el.getAttribute('data-full') || '';
      function apply() {
        if (!el.isConnected || el.clientWidth <= 0) return;
        var style = window.getComputedStyle(el);
        var pad = (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
        var available = el.clientWidth - pad - 4;
        if (available <= 0) { el.textContent = ''; return; }
        var canvas = fitChipText._c || (fitChipText._c = document.createElement('canvas'));
        var ctx = canvas.getContext('2d');
        ctx.font = style.fontWeight + ' ' + style.fontSize + ' ' + style.fontFamily;
        if (ctx.measureText(full).width <= available) {
          el.textContent = full;
          return;
        }
        var lo = 0;
        var hi = full.length;
        while (lo < hi) {
          var mid = Math.ceil((lo + hi) / 2);
          if (ctx.measureText(full.slice(0, mid)).width <= available) lo = mid;
          else hi = mid - 1;
        }
        el.textContent = full.slice(0, lo);
      }
      apply();
      requestAnimationFrame(apply);
    }

    window.addEventListener('resize', function() {
      document.querySelectorAll('.cal-chip').forEach(fitChipText);
    });

    function initCalendar() {
      const calendarEl = document.getElementById('calendar');
      calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        locale: 'zh-tw',
        headerToolbar: {
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth'
        },
        buttonText: { today: '今天', month: '月' },
        height: 'auto',
        contentHeight: 'auto',
        fixedWeekCount: false,
        dayMaxEventRows: 3,
        eventDisplay: 'block',
        eventContent: function(arg) {
          var chip = document.createElement('div');
          chip.className = 'cal-chip';
          chip.setAttribute('data-full', arg.event.title || '');
          chip.textContent = arg.event.title || '';
          chip.style.background = arg.event.backgroundColor || '#334155';
          return { domNodes: [chip] };
        },
        eventDidMount: function(info) {
          var chip = info.el.querySelector('.cal-chip');
          if (chip) fitChipText(chip);
        },
        editable: true,
        eventStartEditable: true,
        eventDurationEditable: false,
        eventClick: function(info) {
          const item = info.event.extendedProps;
          openModal(item.rowIndex, item.versionType);
        },
        eventDragStart: function() {
          document.body.classList.add("fc-dragging");
        },
        eventDragStop: function(info) {
          document.body.classList.remove("fc-dragging");
          var jsEvent = info.jsEvent;
          var prevBtn = document.querySelector(".fc-prev-button");
          var nextBtn = document.querySelector(".fc-next-button");
          function isOver(btn) {
            if (!btn) return false;
            var r = btn.getBoundingClientRect();
            return jsEvent.clientX >= r.left && jsEvent.clientX <= r.right &&
                   jsEvent.clientY >= r.top && jsEvent.clientY <= r.bottom;
          }
          var direction = isOver(prevBtn) ? -1 : (isOver(nextBtn) ? 1 : 0);
          if (direction !== 0) {
            var props = info.event.extendedProps;
            var oldDate = info.event.start;
            var newDate = new Date(oldDate);
            newDate.setMonth(newDate.getMonth() + direction);
            var ymd = newDate.getFullYear() + "-" + String(newDate.getMonth() + 1).padStart(2, "0") + "-" + String(newDate.getDate()).padStart(2, "0");
            callAppsScript("updateEventDate", { rowIndex: props.rowIndex, versionType: props.versionType, newDate: ymd }).then(function(res) {
                if (res.success) {
                  var item = globalProjectsData.find(function(p) { return p.rowIndex == props.rowIndex; });
                  if (item) {
                    if (props.versionType === "tdm") item.tdmTargetDate = ymd;
                    else item.normalTargetDate = ymd;
                  }
                  if (direction < 0) calendar.prev(); else calendar.next();
                  renderCalendarEvents(globalProjectsData);
                } else alert(res.message || "改期失敗");
              }).catch(function(err) { alert("改期失敗：" + err); });
          }
          document.querySelectorAll(".fc-arrow-hover").forEach(function(el) { el.classList.remove("fc-arrow-hover"); });
        },
        eventDragStart: function() {
          document.getElementById("edgeLeft").classList.add("active");
          document.getElementById("edgeRight").classList.add("active");
          window._edgeNavLock = false;
          window._onEdgeMove = function(e) {
            if (window._edgeNavLock) return;
            var wrap = document.getElementById("calendarWrap");
            if (!wrap) return;
            var rect = wrap.getBoundingClientRect();
            var x = e.clientX || (e.touches && e.touches[0] && e.touches[0].clientX);
            if (!x) return;
            if (x < rect.left + 70) {
              window._edgeNavLock = true;
              calendar.prev();
              setTimeout(function() { window._edgeNavLock = false; }, 600);
            } else if (x > rect.right - 70) {
              window._edgeNavLock = true;
              calendar.next();
              setTimeout(function() { window._edgeNavLock = false; }, 600);
            }
          };
          document.addEventListener("pointermove", window._onEdgeMove);
          document.addEventListener("touchmove", window._onEdgeMove, { passive: true });
        },
        eventDragStop: function(info) {
          document.getElementById("edgeLeft").classList.remove("active");
          document.getElementById("edgeRight").classList.remove("active");
          if (window._onEdgeMove) {
            document.removeEventListener("pointermove", window._onEdgeMove);
            document.removeEventListener("touchmove", window._onEdgeMove);
            window._onEdgeMove = null;
          }
        },
        eventDrop: function(info) {
          var props = info.event.extendedProps;
          var newDate = info.event.startStr.substring(0, 10);

          callAppsScript("updateEventDate", { rowIndex: props.rowIndex, versionType: props.versionType, newDate: newDate }).then(function(res) {
              if (!res || !res.success) {
                info.revert();
                alert("更新失敗：" + ((res && res.message) || ""));
                return;
              }
              var item = globalProjectsData.find(function(p) { return p.rowIndex == props.rowIndex; });
              if (item) {
                if (props.versionType === "tdm") item.tdmTargetDate = newDate;
                else item.normalTargetDate = newDate;
              }
              applyFilters();
            }).catch(function(err) {
              info.revert();
              alert("更新失敗：" + err);
            });
        },

      });
      calendar.render();

      // 拖曳到左右箭頭切換月份
      setTimeout(function() {
        var prevBtn = document.querySelector(".fc-prev-button");
        var nextBtn = document.querySelector(".fc-next-button");
        function setupArrowDrop(btn, direction) {
          if (!btn) return;
          btn.addEventListener("dragover", function(e) {
            e.preventDefault();
            btn.classList.add("fc-arrow-hover");
          });
          btn.addEventListener("dragleave", function() {
            btn.classList.remove("fc-arrow-hover");
          });
          btn.addEventListener("drop", function(e) {
            e.preventDefault();
            btn.classList.remove("fc-arrow-hover");
            if (direction === "prev") calendar.prev();
            else calendar.next();
          });
        }
        setupArrowDrop(prevBtn, "prev");
        setupArrowDrop(nextBtn, "next");
      }, 300);
    }

    function loadMonthIfNeeded(yearMonth) {
      // 已改為一次載入全部，不再按月載入
    }

    function renderCalendarView() {
      setTimeout(() => { calendar.updateSize(); }, 150);
    }

    function initSearchableSelect(elementId, items, defaultText = '', onChangeCallback = null) {
      if (choicesInstances[elementId]) {
        choicesInstances[elementId].destroy();
      }
      
      const selectEl = document.getElementById(elementId);
      let html = defaultText ? `<option value="">${defaultText}</option>` : '';
      html += items.map(item => `<option value="${item}">${item}</option>`).join('');
      selectEl.innerHTML = html;

      choicesInstances[elementId] = new Choices(selectEl, {
        searchEnabled: true,
        searchPlaceholderValue: '搜尋 ...',
        itemSelectText: '',
        noResultsText: '無結果',
        noChoicesText: '無選項',
        position: 'bottom',
        shouldSort: false
      });

      if (onChangeCallback) {
        selectEl.addEventListener('change', onChangeCallback);
      }
    }

    function populateModalSelect(elementId, items) {
      const selectEl = document.getElementById(elementId);
      if (!selectEl) return;
      selectEl.innerHTML = items.map(item => `<option value="${item}">${item}</option>`).join('');
    }

    function loadDropdownOptions() {
      startLoading('正在載入類別...');
      callAppsScript("getCategories").then(function(cats) {
          initSearchableSelect('catSelect', cats, '', onCategoryChange);
          initSearchableSelect('filterCategory', cats, '所有節目', applyFilters);
          var titleEl = document.getElementById("titleInput");
          if (titleEl) titleEl.addEventListener("input", onTitleInput);
          finishLoading();
        }).catch(function() { finishLoading(); });
      startLoading('正在載入負責人...');
      callAppsScript("getProjectManagers").then(function(managers) {
          managersList = managers || [];
          initSearchableSelect('leaderSelect', managers, '未指定');
          initSearchableSelect('filterLeader', managers, '所有負責人', applyFilters);
          finishLoading();
        }).catch(function() { finishLoading(); });
      startLoading('正在載入成員...');
      callAppsScript("getMembers").then(function(members) {
          membersList = members || [];
          initSearchableSelect('editorSelect', members, '未指定');
          initSearchableSelect('filterEditor', members, '所有剪接師', applyFilters);
          finishLoading();
        }).catch(function() { finishLoading(); });
      callAppsScript("getDesigners").then(function(designers) {
          designersList = designers || [];
          fillDesignerSelect("coverDesignerSelect", "");
        }).catch(function() {});
    }

    function loadData() {
      startLoading('正在載入專案資料...');
      callAppsScript("getProjects").then(function(items) {
          globalProjectsData = items || [];
          applyFilters();
          renderCalendarEvents(globalProjectsData);
          finishLoading();
        }).catch(function() { finishLoading(); });
    }

    function applyFilters() {
      const keyword = document.getElementById('filterKeyword').value.toLowerCase().trim();
      const leader = document.getElementById('filterLeader').value;
      const editor = document.getElementById('filterEditor').value;
      const category = document.getElementById('filterCategory').value;

      const filtered = globalProjectsData.filter(item => {
        const matchKeyword = !keyword || 
          (item.title && item.title.toLowerCase().includes(keyword)) || 
          (item.notes && item.notes.toLowerCase().includes(keyword));

        const matchLeader = !leader || item.leader === leader;
        const matchEditor = !editor || item.editor === editor;
        const matchCategory = !category || item.category === category;

        return matchKeyword && matchLeader && matchEditor && matchCategory;
      });

      filtered.sort(function(a, b) {
        var da = a.normalTargetDate || "";
        var db = b.normalTargetDate || "";
        if (!da && !db) return 0;
        if (!da) return 1;
        if (!db) return -1;
        return db.localeCompare(da);
      });

      renderTable(filtered);
    }

    function resetFilters() {
      document.getElementById('filterKeyword').value = '';

      if (choicesInstances['filterLeader']) choicesInstances['filterLeader'].setChoiceByValue('');
      if (choicesInstances['filterEditor']) choicesInstances['filterEditor'].setChoiceByValue('');
      if (choicesInstances['filterCategory']) choicesInstances['filterCategory'].setChoiceByValue('');

      applyFilters();
    }

    function getBadgeClass(status) {
      status = (status || '').trim();
      return statusConfig[status] ? statusConfig[status].class : 'status-badge';
    }

    function selectedValue(id) {
      var el = document.getElementById(id);
      if (!el) return "";
      if (choicesInstances[id] && typeof choicesInstances[id].getValue === "function") {
        var picked = choicesInstances[id].getValue(true);
        if (picked) return picked;
      }
      return el.value || "";
    }
    function designerNames() {
      return (designersList || []).map(function(d) { return d.name || d; }).filter(Boolean);
    }
    function fillDesignerSelect(id, selected) {
      var names = designerNames();
      if (selected && names.indexOf(selected) === -1) names = names.concat([selected]);
      initSearchableSelect(id, names, '未指定');
      if (selected && choicesInstances[id]) {
        try { choicesInstances[id].setChoiceByValue(selected); } catch (e) {}
      }
    }
    function toggleCoverFields(status) {
      var hide = status === "不發佈";
      ["coverDesignerGroup", "coverUrlGroup", "modalCoverGroup", "modalCoverUrlGroup", "adminCoverDesigner", "adminCoverUrl"].forEach(function(id) {
        var el = document.getElementById(id);
        if (!el) return;
        var box = el.closest(".mb-2, .col-md-6, .col-12") || el;
        box.style.display = hide ? "none" : "";
      });
    }
    function needsCover(item) {
      return item && item.normalStatus !== "不發佈";
    }
    function coverLine(item) {
      if (!needsCover(item)) return "";
      var name = item.coverDesigner || "";
      var url = item.coverUrl || "";
      var text = name ? ("封面：" + name) : "封面：未指定";
      var color = name ? "#5b6b80" : "#b45309";
      var link = url ? ' <a href="' + url + '" target="_blank" class="btn btn-xs btn-outline-primary py-0 px-2" style="font-size:0.7rem;">開啟封面</a>' : ' <span style="color:#b45309;">未有連結</span>';
      return '<div style="font-size:0.72rem;color:' + color + ';">' + text + link + '</div>';
    }
    function renderTable(items) {
      const tbodyDesktop = document.getElementById('tableBodyDesktop');
      const mobileContainer = document.getElementById('mobileCardsContainer');

      if (!items || items.length === 0) {
        tbodyDesktop.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">未找到符合條件的專案 </td></tr>';
        mobileContainer.innerHTML = '<div class="text-center text-muted py-4 small">未找到符合條件的專案 </div>';
        return;
      }

      tbodyDesktop.innerHTML = items.map(item => {
        let normalClass = getBadgeClass(item.normalStatus);
        let tdmClass = getBadgeClass(item.tdmStatus);

        let tdmCell = item.needTdm === '是' ? `
          <div class="mb-1">
            <span class="version-tag">TDM</span>
            <span class="status-badge ${tdmClass} ms-1">${item.tdmStatus}</span>
          </div>
          <div class="text-muted" style="font-size:0.75rem;">
            交片 : ${item.tdmTargetDate || '-'}
            <button class="btn btn-sm btn-link p-0 ms-1 text-decoration-none" onclick="openModal(${item.rowIndex}, 'tdm')">編輯 /更新 </button>
          </div>
        ` : '<span class="text-muted">-</span>';

        let driveLinkHtml = (item.driveUrl && item.driveUrl.trim() !== '' && item.driveUrl !== '#')
          ? `<a href="${item.driveUrl}" target="_blank" class="text-decoration-none text-muted fw-semibold">影片連結 </a>`
          : `<span class="text-muted">-</span>`;

        return `
          <tr>
            <td>
              <div class="fw-semibold text-dark">${item.title}</div>
              <small class="text-muted">${item.category}</small>
            </td>
            <td>
              <div>${item.leader}</div>
              <small class="text-muted">剪接 : ${item.editor}</small>${coverLine(item)}
            </td>
            <td>
              <div class="mb-1">
                <span class="version-tag">IG</span>
                <span class="status-badge ${normalClass} ms-1">${item.normalStatus}</span>
              </div>
              <div class="text-muted" style="font-size:0.75rem;">
                發佈 : ${item.normalTargetDate || '-'}
                <button class="btn btn-sm btn-link p-0 ms-1 text-decoration-none" onclick="openModal(${item.rowIndex}, 'normal')">編輯 /更新 </button>
              </div>
            </td>
            <td>${tdmCell}</td>
            <td>${driveLinkHtml}</td>
          </tr>
        `;
      }).join('');

      mobileContainer.innerHTML = items.map(item => {
        let normalClass = getBadgeClass(item.normalStatus);
        let tdmClass = getBadgeClass(item.tdmStatus);

        let tdmBlock = item.needTdm === '是' ? `
          <div class="col-6">
            <div class="mobile-version-box">
              <div class="d-flex justify-content-between align-items-center mb-1">
                <span class="version-tag">TDM</span>
                <button class="btn btn-xs btn-link p-0 text-decoration-none fw-bold" style="font-size: 0.75rem;" onclick="openModal(${item.rowIndex}, 'tdm')">編輯 </button>
              </div>
              <div class="mb-1"><span class="status-badge ${tdmClass}">${item.tdmStatus}</span></div>
              <div class="text-muted" style="font-size: 0.72rem;">交片 : ${item.tdmTargetDate || '-'}</div>
            </div>
          </div>
        ` : '';

        let mobileDriveBtn = (item.driveUrl && item.driveUrl.trim() !== '' && item.driveUrl !== '#')
          ? `<a href="${item.driveUrl}" target="_blank" class="btn btn-xs btn-outline-primary py-1 px-2" style="font-size: 0.72rem; border-radius: 6px;">影片 </a>`
          : `<span class="text-muted" style="font-size: 0.72rem;">無連結 </span>`;

        return `
          <div class="mobile-project-card">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <div>
                <div class="fw-bold text-dark" style="font-size: 0.95rem;">${item.title}</div>
                <span class="badge bg-light text-secondary border mt-1" style="font-size: 0.68rem;">${item.category}</span>
              </div>
              ${mobileDriveBtn}
            </div>
            
            <div class="d-flex flex-wrap gap-3 text-muted mb-2 pb-1" style="font-size: 0.78rem;">
              <span>負責人 : ${item.leader}</span>
              <span>剪接 : ${item.editor}</span>${coverLine(item)}
            </div>

            <div class="row g-2">
              <div class="${item.needTdm === '是' ? 'col-6' : 'col-12'}">
                <div class="mobile-version-box">
                  <div class="d-flex justify-content-between align-items-center mb-1">
                    <span class="version-tag">IG</span>
                    <button class="btn btn-xs btn-link p-0 text-decoration-none fw-bold" style="font-size: 0.75rem;" onclick="openModal(${item.rowIndex}, 'normal')">編輯 </button>
                  </div>
                  <div class="mb-1"><span class="status-badge ${normalClass}">${item.normalStatus}</span></div>
                  <div class="text-muted" style="font-size: 0.72rem;">發佈 : ${item.normalTargetDate || '-'}</div>
                </div>
              </div>
              ${tdmBlock}
            </div>
          </div>
        `;
      }).join('');
    }

    function renderCalendarEvents(items) {
      calendar.removeAllEvents();
      items.forEach(item => {
        const catColor = getCategoryColor(item.category);

        if (item.normalTargetDate) {
          const shortStatus = statusShortMap[item.normalStatus] || '';
          const statusText = shortStatus ? `${shortStatus}` : '';

          calendar.addEvent({
            title: `[IG${statusText}] ${item.title}`,
            start: item.normalTargetDate,
            backgroundColor: catColor,
            borderColor: catColor,
            textColor: '#ffffff',
            editable: true,
            extendedProps: {
              rowIndex: item.rowIndex,
              versionType: 'normal'
            }
          });
        }

        if (item.needTdm === '是' && item.tdmTargetDate) {
          const shortStatus = statusShortMap[item.tdmStatus] || '';
          const statusText = shortStatus ? `${shortStatus}` : '';

          calendar.addEvent({
            title: `[TDM${statusText}] ${item.title}`,
            start: item.tdmTargetDate,
            backgroundColor: catColor,
            borderColor: catColor,
            textColor: '#ffffff',
            editable: true,
            extendedProps: {
              rowIndex: item.rowIndex,
              versionType: 'tdm'
            }
          });
        }
      });
    }


    // ===== 名稱與類別自動連動（不鎖定） =====
    var categoryPrefixMap = [
      { prefix: "1分鐘_", category: "1分鐘就有60秒過去" },
      { prefix: "小城遊記_", category: "小城遊記" },
      { prefix: "培正Talkshow_", category: "培正 Talkshow" },
      { prefix: "培正 Talkshow_", category: "培正 Talkshow" },
      { prefix: "年少有你_", category: "年少有你" },
      { prefix: "走進中華大觀園_", category: "走進中華大觀園" },
      { prefix: "紅藍檔案_", category: "紅藍檔案" },
      { prefix: "校園我 say_", category: "校園我 say" },
      { prefix: "校園我say_", category: "校園我 say" },
      { prefix: "案件重演_", category: "案件重演" },
      { prefix: "動力「培」FUN_", category: "動力「培」FUN" },
      { prefix: "講呢 D_", category: "講呢 D" },
      { prefix: "講呢D_", category: "講呢 D" },
      { prefix: "1分鐘", category: "1分鐘就有60秒過去" },
      { prefix: "培正Talkshow", category: "培正 Talkshow" },
      { prefix: "培正 Talkshow", category: "培正 Talkshow" },
      { prefix: "年少有你", category: "年少有你" },
      { prefix: "走進中華大觀園", category: "走進中華大觀園" },
      { prefix: "小城遊記", category: "小城遊記" },
      { prefix: "紅藍檔案", category: "紅藍檔案" },
      { prefix: "校園我 say", category: "校園我 say" },
      { prefix: "校園我say", category: "校園我 say" },
      { prefix: "案件重演", category: "案件重演" },
      { prefix: "動力「培」FUN", category: "動力「培」FUN" },
      { prefix: "講呢 D", category: "講呢 D" },
      { prefix: "講呢D", category: "講呢 D" }
    ];

    var talkshowCats = ["培正 Talkshow", "培正Talkshow", "年少有你", "走進中華大觀園"];

    function isNonRegular(cat) {
      return !cat || cat.indexOf("非恆常") !== -1 || cat.indexOf("直播") !== -1;
    }

    function isTalkshowCat(cat) {
      return talkshowCats.indexOf(cat) !== -1 || (cat && cat.indexOf("Talkshow") !== -1);
    }

    function getPrefixForCategory(cat) {
      if (!cat || isNonRegular(cat)) return "";
      if (cat.indexOf("1分鐘") !== -1) return "1分鐘_";
      if (isTalkshowCat(cat)) return "Talkshow_";
      return cat + "_";
    }

    function stripKnownPrefix(title) {
      var t = (title || "").trim();
      var prefixes = ["Talkshow_", "1分鐘_", "培正Talkshow_", "培正 Talkshow_", "年少有你_", "走進中華大觀園_",
        "小城遊記_", "紅藍檔案_", "校園我 say_", "校園我say_", "案件重演_", "動力「培」FUN_", "講呢 D_", "講呢D_",
        "培正Talkshow", "培正 Talkshow", "年少有你", "走進中華大觀園", "小城遊記", "紅藍檔案"];
      for (var i = 0; i < prefixes.length; i++) {
        if (t.indexOf(prefixes[i]) === 0) {
          return t.substring(prefixes[i].length).trim();
        }
      }
      return t;
    }

    function detectCategoryFromTitle(title) {
      if (!title) return null;
      var t = title.trim();
      if (t.indexOf("Talkshow_") === 0) return "培正 Talkshow";
      if (t.indexOf("1分鐘_") === 0 || t.indexOf("1分鐘") === 0) return "1分鐘就有60秒過去";
      for (var i = 0; i < categoryPrefixMap.length; i++) {
        if (t.indexOf(categoryPrefixMap[i].prefix) === 0) {
          return categoryPrefixMap[i].category;
        }
      }
      return null;
    }

    function onTitleInput() {
      var titleEl = document.getElementById("titleInput");
      var title = titleEl ? titleEl.value : "";
      var detected = detectCategoryFromTitle(title);
      if (detected && choicesInstances["catSelect"]) {
        try { choicesInstances["catSelect"].setChoiceByValue(detected); } catch (e) {}
      }
    }

    function onCategoryChange() {
      var catEl = document.getElementById("catSelect");
      var titleEl = document.getElementById("titleInput");
      if (!catEl || !titleEl) return;
      var cat = catEl.value;
      var raw = stripKnownPrefix(titleEl.value || "");
      if (isNonRegular(cat)) {
        titleEl.value = raw;
        return;
      }
      var prefix = getPrefixForCategory(cat);
      titleEl.value = prefix ? (prefix + raw) : raw;
    }

    function handleSubmit(form) {
      event.preventDefault();
      const btn = document.getElementById('subBtn');
      btn.disabled = true;
      btn.innerText = '建立中 ...';
      var data = {};
      Array.prototype.forEach.call(form.elements, function(el) {
        if (!el.name || el.disabled) return;
        if (el.type === "checkbox") data[el.name] = el.checked;
        else data[el.name] = el.value;
      });
      callAppsScript("addProject", actorPayload(data)).then(function(res) {
        alert(res.message);
        form.reset();
        document.getElementById('tdmDateGroup').style.display = 'none';
        btn.disabled = false;
        btn.innerText = '建立項目';
        loadDropdownOptions();
        loadData();
      }).catch(function(err) {
        btn.disabled = false;
        btn.innerText = '建立項目';
        alert("建立失敗：" + err);
      });
    }

    function openModal(rowIndex, versionType = 'normal') {
      const item = globalProjectsData.find(p => p.rowIndex == rowIndex);
      if (!item) return;

      document.getElementById('modalRowIndex').value = item.rowIndex;
      document.getElementById('modalVersionType').value = versionType;
      document.getElementById('modalTitle').innerText = item.title;
      document.getElementById('modalSubTitle').innerText = versionType === 'tdm' ? '正在編輯 「 TDM 版本 」 進度' : '正在編輯 「 IG 版本 」 進度';
      
      initSearchableSelect('modalLeader', managersList, '未指定');
      if (item.leader && choicesInstances['modalLeader']) {
        try { choicesInstances['modalLeader'].setChoiceByValue(item.leader); } catch (e) {}
      }
      initSearchableSelect('modalEditor', membersList, '未指定');
      if (item.editor && choicesInstances['modalEditor']) {
        try { choicesInstances['modalEditor'].setChoiceByValue(item.editor); } catch (e) {}
      }
      if (!designersList.length) {
        callAppsScript("getDesigners").then(function(list) {
          designersList = list || [];
          fillDesignerSelect('modalCoverDesigner', item.coverDesigner || '');
        });
      }
      fillDesignerSelect('modalCoverDesigner', item.coverDesigner || '');
      var coverUrlEl = document.getElementById('modalCoverUrl');
      if (coverUrlEl) coverUrlEl.value = item.coverUrl || '';
      var hideCover = versionType === 'tdm' || item.normalStatus === '不發佈';
      var coverGroup = document.getElementById('modalCoverGroup');
      var coverUrlGroup = document.getElementById('modalCoverUrlGroup');
      if (coverGroup) coverGroup.style.display = hideCover ? 'none' : '';
      if (coverUrlGroup) coverUrlGroup.style.display = hideCover ? 'none' : '';

      const normalGroup = document.getElementById('modalNormalDateGroup');
      const tdmGroup = document.getElementById('modalTdmDateGroup');

      if (versionType === 'tdm') {
        normalGroup.style.display = 'none';
        tdmGroup.style.display = 'block';
        document.getElementById('modalTdmDate').value = item.tdmTargetDate || '';
      } else {
        normalGroup.style.display = 'block';
        tdmGroup.style.display = 'none';
        document.getElementById('modalNormalDate').value = item.normalTargetDate || '';
      }

      document.getElementById('modalStatus').value = versionType === 'tdm' ? item.tdmStatus : item.normalStatus;
      document.getElementById('modalNotes').value = item.notes || '';
      document.getElementById('modalDriveUrl').value = item.driveUrl || '';
      
      let modalDriveBtn = (item.driveUrl && item.driveUrl.trim() !== '' && item.driveUrl !== '#')
        ? `<a href="${item.driveUrl}" target="_blank" class="btn btn-sm btn-outline-primary w-100 py-2" style="border-radius: 8px;">開啟影片 </a>`
        : `<button class="btn btn-sm btn-light text-muted w-100 py-2" disabled style="border-radius: 8px;">未提供  影片連結 </button>`;

      document.getElementById('modalDriveLink').innerHTML = modalDriveBtn;
      var coverLink = document.getElementById('modalCoverLink');
      if (coverLink) {
        coverLink.innerHTML = (item.coverUrl && item.coverUrl.trim())
          ? '<a href="' + item.coverUrl + '" target="_blank" class="btn btn-sm btn-outline-primary w-100 py-2" style="border-radius: 8px;">開啟封面</a>'
          : '<button class="btn btn-sm btn-light text-muted w-100 py-2" disabled style="border-radius: 8px;">未提供封面連結</button>';
      }
      
      updateModal.show();
    }

    function clearDateIfUnpublished(status) {
      if (status !== "不發佈") return;
      var versionType = document.getElementById("modalVersionType").value;
      if (versionType === "tdm") document.getElementById("modalTdmDate").value = "";
      else document.getElementById("modalNormalDate").value = "";
    }
    function saveProgress() {
      const rowIndex = document.getElementById('modalRowIndex').value;
      const versionType = document.getElementById('modalVersionType').value;
      const leader = document.getElementById('modalLeader').value;
      const editor = document.getElementById('modalEditor').value;
      const coverDesigner = selectedValue('modalCoverDesigner');
      const coverUrl = document.getElementById('modalCoverUrl') ? document.getElementById('modalCoverUrl').value.trim() : '';
      const status = document.getElementById('modalStatus').value;
      const notes = document.getElementById('modalNotes').value;

      const normalTargetDate = status === "不發佈" ? "" : ((versionType === 'normal') ? document.getElementById('modalNormalDate').value : null);
      const tdmTargetDate = status === "不發佈" ? "" : ((versionType === 'tdm') ? document.getElementById('modalTdmDate').value : null);
      const driveUrl = document.getElementById('modalDriveUrl').value.trim();

      const btn = document.getElementById('saveProgressBtn');
      btn.disabled = true;
      btn.innerText = '儲存中 ...';

      callAppsScript("updateVersionProgress", actorPayload({
        rowIndex: rowIndex,
        versionType: versionType,
        status: status,
        notes: notes,
        leader: leader,
        editor: editor,
        normalTargetDate: normalTargetDate,
        tdmTargetDate: tdmTargetDate,
        driveUrl: driveUrl,
        coverDesigner: coverDesigner,
        coverUrl: coverUrl
      })).then(function(res) {
        btn.disabled = false;
        btn.innerText = '儲存變更';
        if (!res || res.success === false) {
          alert("更新失敗：" + ((res && res.message) || ""));
          return;
        }
        updateModal.hide();
        loadData();
      }).catch(function(err) {
        btn.disabled = false;
        btn.innerText = '儲存變更';
        alert('更新失敗：' + err);
      });
    }

    function startInitialLoadForRefresh() {
      pendingLoads = 0;
      loadStarted = false;
      if (!isLoggedIn) {
        requireLogin();
        return;
      }
      startInitialLoad();
    }

    // ===== 手機底部導覽切換 =====
    function switchMobileView(view) {
      document.querySelectorAll(".bottom-nav-btn").forEach(function(btn) {
        btn.classList.toggle("active", btn.getAttribute("data-view") === view);
      });

      if (view === "admin") {
        openAdminPanel();
        return;
      }
      if (view === "activity") {
        openActivityPanel();
        return;
      }
      if (view === "profile") {
        openProfilePanel();
        return;
      }

      var adminPanel = document.getElementById("adminPanel");
      if (adminPanel && adminPanel.style.display !== "none") {
        closeAdminPanel();
      }
      var actPanel = document.getElementById("activityPanel");
      if (actPanel && actPanel.style.display !== "none") {
        closeActivityPanel();
      }
      closeProfilePanel();

      if (view === "calendar") {
        var calTab = document.getElementById("calendar-tab");
        if (calTab) calTab.click();
        setTimeout(renderCalendarView, 100);
      } else if (view === "list") {
        var listTab = document.getElementById("list-tab");
        if (listTab) listTab.click();
      }
      var main = document.querySelector(".container-fluid.pb-5");
      if (main) playPanel(main);
    }

    // ===== 電腦左右面板收合 =====
    var panelState = { left: false, right: false };

    function togglePanel(side) {
      var panel = document.getElementById(side === "left" ? "leftPanel" : "rightPanel");
      var row = document.getElementById("mainRow");
      var btn = document.getElementById(side === "left" ? "toggleLeftBtn" : "toggleRightBtn");
      if (!panel || !row) return;

      panelState[side] = !panelState[side];
      panel.classList.toggle("collapsed", panelState[side]);

      if (side === "left") {
        row.classList.toggle("left-hidden", panelState.left);
        btn.innerText = panelState.left ? "▶ 展開左側" : "◀ 收合左側";
      } else {
        row.classList.toggle("right-hidden", panelState.right);
        btn.innerText = panelState.right ? "◀ 展開右側" : "收合右側 ▶";
      }

      if (calendar) setTimeout(function() { calendar.updateSize(); }, 200);
    }


    // ===== 拍攝活動（多時段）=====
    var activityModal = null;
    var activityData = [];
    var slotCounter = 0;



    function switchToView(view) {
      closeAdminPanel();
      closeActivityPanel();
      closeProfilePanel();
      if (view === "calendar") {
        var calTab = document.getElementById("calendar-tab");
        if (calTab) calTab.click();
        setTimeout(renderCalendarView, 100);
      } else if (view === "list") {
        var listTab = document.getElementById("list-tab");
        if (listTab) listTab.click();
      }
      var main = document.querySelector(".container-fluid.pb-5");
      if (main) playPanel(main);
    }

    function openSideMenu() {
      var menu = document.getElementById("sideMenu");
      var overlay = document.getElementById("sideMenuOverlay");
      if (!menu) return;
      menu.classList.add("open");
      menu.style.transform = "translateX(0)";
      if (overlay) overlay.style.display = "block";
    }
    function closeSideMenu() {
      var menu = document.getElementById("sideMenu");
      var overlay = document.getElementById("sideMenuOverlay");
      if (!menu) return;
      menu.classList.remove("open");
      menu.style.transform = "translateX(-100%)";
      if (overlay) overlay.style.display = "none";
    }
    function toggleSideMenu() {
      var menu = document.getElementById("sideMenu");
      if (!menu) return;
      if (menu.classList.contains("open")) closeSideMenu();
      else openSideMenu();
    }


    var activityCalendar = null;

    function showActivityMode(mode) {
      var list = document.getElementById("activityList");
      var cal = document.getElementById("activityCalendar");
      var tabL = document.getElementById("actTabList");
      var tabC = document.getElementById("actTabCal");
      if (list) list.style.display = mode === "list" ? "" : "none";
      if (cal) cal.style.display = mode === "calendar" ? "" : "none";
      if (tabL) tabL.classList.toggle("active", mode === "list");
      if (tabC) tabC.classList.toggle("active", mode === "calendar");
      if (mode === "calendar") renderActivityCalendar();
    }

    function activityEvents() {
      var events = [];
      (activityData || []).forEach(function(a) {
        (a.slots || []).forEach(function(s) {
          var parsed = parseSlotDate(s.date || "");
          if (!parsed.date) return;
          var title = a.name || "未命名";
          events.push({
            title: title,
            start: parsed.date,
            allDay: true,
            backgroundColor: "#0f172a",
            borderColor: "#0f172a",
            extendedProps: { rowIndex: a.rowIndex }
          });
        });
      });
      return events;
    }

    function renderActivityCalendar() {
      var el = document.getElementById("activityCalendar");
      if (!el || typeof FullCalendar === "undefined") return;
      if (!activityCalendar) {
        activityCalendar = new FullCalendar.Calendar(el, {
          initialView: "dayGridMonth",
          locale: "zh-tw",
          headerToolbar: { left: "prev,next today", center: "title", right: "" },
          buttonText: { today: "今天", month: "月" },
          height: "auto",
          contentHeight: "auto",
          fixedWeekCount: false,
          dayMaxEventRows: 2,
          eventDisplay: "block",
          eventContent: function(arg) {
            var chip = document.createElement("div");
            chip.className = "cal-chip";
            chip.setAttribute("data-full", arg.event.title || "");
            chip.textContent = arg.event.title || "";
            chip.style.background = arg.event.backgroundColor || "#0f172a";
            return { domNodes: [chip] };
          },
          eventDidMount: function(info) {
            var chip = info.el.querySelector(".cal-chip");
            if (chip) fitChipText(chip);
          },
          eventClick: function(info) {
            openActivityForm(info.event.extendedProps.rowIndex);
          }
        });
        activityCalendar.render();
      }
      activityCalendar.removeAllEvents();
      activityCalendar.addEventSource(activityEvents());
      setTimeout(function() { activityCalendar.updateSize(); }, 50);
    }

    function openProfilePanel() {
      var admin = document.getElementById("adminPanel");
      if (admin) admin.style.display = "none";
      closeActivityPanel();
      var main = document.querySelector(".container-fluid.pb-5");
      if (main && main.id !== "profilePanel") main.style.display = "none";
      var panel = document.getElementById("profilePanel");
      var header = document.querySelector(".app-header");
      var headerH = header ? header.offsetHeight : 60;
      if (panel) {
        panel.style.display = "block";
        panel.style.position = "fixed";
        panel.style.top = headerH + "px";
        panel.style.left = "0";
        panel.style.right = "0";
        panel.style.bottom = "54px";
        panel.style.zIndex = "1025";
        panel.style.background = "#f8fafc";
        panel.style.overflowY = "auto";
        panel.style.padding = "16px";
        playPanel(panel);
      }
      document.querySelectorAll(".bottom-nav-btn").forEach(function(btn) {
        btn.classList.toggle("active", btn.getAttribute("data-view") === "profile");
      });
      if (!activityData.length) {
        callAppsScript("getActivities").then(function(res) {
          if (res && res.success) activityData = res.data || [];
          renderProfile();
        }).catch(function() { renderProfile(); });
      } else {
        renderProfile();
      }
      window.scrollTo(0, 0);
    }

    function closeProfilePanel() {
      var panel = document.getElementById("profilePanel");
      if (panel) {
        panel.style.display = "none";
        panel.style.position = "";
        panel.style.inset = "";
        panel.style.zIndex = "";
        panel.style.background = "";
        panel.style.overflowY = "";
        panel.style.padding = "";
      }
    }


    function openRedBlue() {
      if (!readLoginSession()) {
        showLoginOverlay();
        return;
      }
      try { sessionStorage.setItem("puiching_rbs_entry", JSON.stringify({ at: Date.now() })); } catch (e) {}
      location.href = "https://puichingtv.top/rbs";
    }

    function logoutUser() {
      try { localStorage.removeItem(LOGIN_KEY); } catch (e) {}
      try { sessionStorage.removeItem("puiching_rbs_entry"); } catch (e) {}
      isLoggedIn = false;
      loadStarted = false;
      pendingLoads = 0;
      googleUser = null;
      var display = document.getElementById("currentUserDisplay");
      if (display) display.innerText = "";
      closeProfilePanel();
      closeActivityPanel();
      closeAdminPanel();
      closeSideMenu();
      showLoginOverlay();
    }

    function renderProfile() {
      var session = readLoginSession() || {};
      var name = (document.getElementById("currentUserDisplay") || {}).innerText || session.name || "未登入";
      var email = session.email || "";
      var nameEl = document.getElementById("profileName");
      var emailEl = document.getElementById("profileEmail");
      var avatar = document.getElementById("profileAvatar");
      if (nameEl) nameEl.innerText = name;
      if (emailEl) emailEl.innerText = email;
      if (avatar) avatar.innerText = (name || "我").slice(0, 1);

      var acts = (activityData || []).filter(function(a) {
        return (a.slots || []).some(function(s) {
          var people = [].concat(s.leaders || [], s.coordinators || [], s.leader ? [s.leader] : [], s.coordinator ? [s.coordinator] : []);
          return people.indexOf(name) !== -1;
        });
      }).sort(function(a, b) { return activityFirstDate(b).localeCompare(activityFirstDate(a)); });
      var actEl = document.getElementById("profileActivities");
      if (actEl) {
        var today = new Date().toISOString().slice(0, 10);
        actEl.innerHTML = acts.length ? acts.map(function(a) {
          var dates = (a.slots || []).map(function(s) { return parseSlotDate(s.date || "").date; }).filter(Boolean);
          var past = dates.length && dates.every(function(d) { return d < today; });
          return '<div class="me-item' + (past ? ' past' : '') + '"><div class="me-item-name">' + (a.name || "未命名") + '</div><div class="me-item-sub">' + (a.item || "") + (dates.length ? " · " + dates.join("、") : "") + '</div></div>';
        }).join("") : '<div class="me-empty">暫時沒有你參與的拍攝</div>';
      }

      var leaveEl = document.getElementById("profileLeave");
      if (leaveEl) {
        var leaves = [];
        acts.forEach(function(a) {
          (a.slots || []).forEach(function(s) {
            var people = [].concat(s.leaders || [], s.coordinators || [], s.leader ? [s.leader] : [], s.coordinator ? [s.coordinator] : []);
            if (people.indexOf(name) === -1) return;
            if (s.leaveStart || s.leaveEnd) {
              leaves.push({ date: s.date || "", text: (a.name || "未命名") + " · " + (s.date || "") + " · 第" + (s.leaveStart || "-") + "–" + (s.leaveEnd || "-") + "節" });
            }
          });
        });
        leaves.sort(function(a, b) { return parseSlotDate(b.date || "").date.localeCompare(parseSlotDate(a.date || "").date); });
        var todayLeave = new Date().toISOString().slice(0, 10);
        leaveEl.innerHTML = leaves.length ? leaves.map(function(item) {
          var d = parseSlotDate(item.date || "").date;
          var past = d && d < todayLeave;
          return '<div class="me-item' + (past ? ' past' : '') + '"><div class="me-item-name">' + item.text + '</div></div>';
        }).join("") : '<div class="me-empty">暫時沒有公假</div>';
      }

      var projects = (globalProjectsData || []).filter(function(p) {
        return p.leader === name || p.editor === name;
      }).sort(function(a, b) { return String(b.normalTargetDate || "").localeCompare(String(a.normalTargetDate || "")); });
      var projEl = document.getElementById("profileProjects");
      if (projEl) {
        projEl.innerHTML = projects.length ? projects.map(function(p) {
          var role = p.leader === name ? "負責" : "剪接";
          var published = p.normalStatus === "已上架" && (p.needTdm !== "是" || p.tdmStatus === "已上架" || p.tdmStatus === "不需要");
          return '<div class="me-item' + (published ? ' past' : '') + '"><div class="me-item-name">' + (p.title || "未命名") + '</div><div class="me-item-sub">' + role + " · " + (p.normalStatus || "") + '</div></div>';
        }).join("") : '<div class="me-empty">暫時沒有你的專案</div>';
      }
      renderDesignWork(name);
    }

    function currentDesignRole(name) {
      var me = (designersList || []).find(function(d) { return (d.name || d) === name; });
      var role = me ? (me.role || "") : "";
      return {
        isLeader: currentUserIsAdmin || role.indexOf("組長") !== -1,
        isMember: role.indexOf("設計組") !== -1
      };
    }
    function renderDesignWork(name) {
      var section = document.getElementById("profileDesignSection");
      var box = document.getElementById("profileDesign");
      if (!section || !box) return;
      var role = currentDesignRole(name);
      if (!role.isLeader && !role.isMember) { section.style.display = "none"; return; }
      section.style.display = "";
      var projects = (globalProjectsData || []).filter(function(p) { return p.normalStatus !== "不發佈"; });
      var list = (role.isLeader ? projects : projects.filter(function(p) { return p.coverDesigner === name; })).slice().sort(function(a, b) { var da = String(a.normalTargetDate || ""); var db = String(b.normalTargetDate || ""); if (!da && !db) return 0; if (!da) return 1; if (!db) return -1; return db.localeCompare(da); });
      box.innerHTML = list.length ? list.map(function(p) {
        var video = (p.driveUrl && p.driveUrl !== "#") ? '<a class="dw-link" href="' + p.driveUrl + '" target="_blank">開啟影片</a>' : '<span class="dw-muted">未有影片連結</span>';
        var cover = (p.coverUrl) ? '<a class="dw-link" href="' + p.coverUrl + '" target="_blank">開啟封面</a>' : '<span class="dw-muted">未有封面</span>';
        var assign = role.isLeader ? '<div class="dw-assign"><select id="assign-' + p.rowIndex + '"></select><button type="button" onclick="assignCover(' + p.rowIndex + ')">分配</button></div>' : '';
        return '<div class="dw-card"><div class="dw-title">' + (p.title || "未命名") + '</div><div class="dw-row"><span>交片日</span><b>' + (p.normalTargetDate || "未定") + '</b></div><div class="dw-row"><span>負責人</span><b title="' + (p.leader || "未指定") + '">' + (p.leader || "未指定") + '</b></div><div class="dw-row"><span>剪接師</span><b title="' + (p.editor || "未指定") + '">' + (p.editor || "未指定") + '</b></div><div class="dw-row"><span>封面設計</span><b title="' + (p.coverDesigner || "未指定") + '">' + (p.coverDesigner || "未指定") + '</b></div><div class="dw-links">' + video + cover + '</div>' + assign + '</div>';
      }).join("") : '<div class="me-empty">' + (role.isLeader ? "暫時沒有可分配的專案" : "暫時沒有分配給你的封面") + '</div>';
      if (role.isLeader) {
        designerNames().forEach(function() {});
        list.forEach(function(p) {
          initSearchableSelect("assign-" + p.rowIndex, designerNames(), "未指定");
          if (p.coverDesigner && choicesInstances["assign-" + p.rowIndex]) {
            try { choicesInstances["assign-" + p.rowIndex].setChoiceByValue(p.coverDesigner); } catch (e) {}
          }
        });
      }
    }
    function assignCover(rowIndex) {
      var item = (globalProjectsData || []).find(function(p) { return p.rowIndex == rowIndex; });
      if (!item) return;
      var designer = selectedValue("assign-" + rowIndex);
      startLoading("正在分配...");
      callAppsScript("updateVersionProgress", actorPayload({
        rowIndex: rowIndex,
        versionType: "normal",
        status: item.normalStatus || "",
        notes: item.notes || "",
        leader: item.leader || "",
        editor: item.editor || "",
        normalTargetDate: item.normalTargetDate || "",
        tdmTargetDate: null,
        driveUrl: item.driveUrl || "",
        coverDesigner: designer,
        coverUrl: item.coverUrl || ""
      })).then(function(res) {
        finishLoading();
        if (!res || res.success === false) { alert((res && res.message) || "分配失敗"); return; }
        item.coverDesigner = designer;
        renderDesignWork((readLoginSession() || {}).name || "");
      }).catch(function(err) { finishLoading(); alert("分配失敗：" + err); });
    }

    function openActivityPanel() {
      closeProfilePanel();
      var admin = document.getElementById("adminPanel");
      if (admin) admin.style.display = "none";
      var panel = document.getElementById("activityPanel");
      var header = document.querySelector(".app-header");
      var headerH = header ? header.offsetHeight : 60;
      if (panel) {
        panel.style.display = "block";
        panel.style.position = "fixed";
        panel.style.top = headerH + "px";
        panel.style.left = "0";
        panel.style.right = "0";
        panel.style.bottom = "54px";
        panel.style.zIndex = "1025";
        panel.style.background = "#f8fafc";
        panel.style.overflowY = "auto";
        panel.style.padding = "16px";
        playPanel(panel);
      }
      document.querySelectorAll(".container-fluid.pb-5").forEach(function(el) {
        if (el.id !== "activityPanel") el.style.display = "none";
      });
      loadActivities();
    }
    function closeActivityDrawer() {
      var drawer = document.getElementById("activityDrawer");
      var overlay = document.getElementById("activityDrawerOverlay");
      if (drawer) drawer.classList.remove("open");
      if (overlay) overlay.classList.remove("show");
    }
    function closeActivityPanel() {
      var panel = document.getElementById("activityPanel");
      if (panel) {
        panel.style.display = "none";
        panel.style.position = "";
        panel.style.inset = "";
        panel.style.zIndex = "";
        panel.style.background = "";
        panel.style.overflowY = "";
        panel.style.padding = "";
      }
      document.querySelectorAll(".container-fluid.pb-5").forEach(function(el) {
        if (el.id !== "activityPanel" && el.id !== "adminPanel" && el.id !== "profilePanel") el.style.display = "";
      });
    }

    function loadActivities() {
      var listEl = document.getElementById("activityList");
      if (listEl) listEl.innerHTML = '<div class="text-center py-4"><div class="loading-spinner mx-auto" style="width:32px;height:32px;border-width:3px;"></div><div class="small text-muted mt-2">載入中...</div></div>';
      callAppsScript("getActivities").then(function(res) {
        if (!res || !res.success) { 
          if (listEl) listEl.innerHTML = '<div class="text-danger text-center py-3">' + (res && res.message ? res.message : "載入失敗") + '</div>';
          return; 
        }
        activityData = res.data || [];
        renderActivityList();
        if (document.getElementById("activityCalendar") && document.getElementById("activityCalendar").style.display !== "none") renderActivityCalendar();
      }).catch(function(err) { 
        if (listEl) listEl.innerHTML = '<div class="text-danger text-center py-3">載入失敗：' + err + '</div>';
      });
    }

    function activityFirstDate(a) {
      var dates = (a.slots || []).map(function(s) { return parseSlotDate(s.date || "").date; }).filter(Boolean).sort();
      return dates[0] || "";
    }

    function renderActivityList() {
      var el = document.getElementById("activityList");
      if (!el) return;
      if (!activityData.length) {
        el.innerHTML = '<div class="act-empty">尚未有拍攝活動<br><span>按右上角新增</span></div>';
        return;
      }
      var sorted = activityData.slice().sort(function(a, b) {
        return activityFirstDate(b).localeCompare(activityFirstDate(a));
      });
      el.innerHTML = sorted.map(function(a) {
        var slotsHtml = (a.slots || []).map(function(s) {
          var leaders = s.leaders || (s.leader ? [s.leader] : []);
          var coords = s.coordinators || (s.coordinator ? [s.coordinator] : []);
          var leaveText = (s.leaveStart || s.leaveEnd) ? ("第" + (s.leaveStart||"-") + "–" + (s.leaveEnd||"-") + "節") : "";
          return '<div class="act-slot">'
            + '<div class="act-date">' + (s.date || "未填日期") + '</div>'
            + '<div class="act-row"><span class="act-k">負責</span><span class="act-v">' + (leaders.join("、") || "—") + '</span><span class="act-n">' + leaders.length + '</span></div>'
            + '<div class="act-row"><span class="act-k">統籌</span><span class="act-v">' + (coords.join("、") || "—") + '</span><span class="act-n">' + coords.length + '</span></div>'
            + (leaveText ? '<div class="act-row"><span class="act-k">公假</span><span class="act-v">' + leaveText + '</span></div>' : '')
            + '</div>';
        }).join("") || '<div class="act-slot act-slot-empty">未有時段</div>';
        var today = new Date().toISOString().slice(0, 10);
        var allDates = (a.slots || []).map(function(s) { return parseSlotDate(s.date || "").date; }).filter(Boolean);
        var fullyPast = allDates.length && allDates.every(function(d) { return d < today; });
        var actions = currentUserIsAdmin
          ? '<button type="button" onclick="openActivityForm(' + a.rowIndex + ')">編輯</button><button type="button" class="danger" onclick="deleteActivityItem(' + a.rowIndex + ')">刪除</button>'
          : '';
        return '<article class="act-card' + (fullyPast ? ' past' : '') + '">'
          + '<div class="act-head">'
          + '<div class="act-titles"><div class="act-item">' + (a.item || "未填項目") + '</div>'
          + '<div class="act-name">' + (a.name || "未命名") + '</div></div>'
          + '<div class="act-actions">' + actions + '</div></div>'
          + '<div class="act-notes"><span>備註</span>' + (a.notes || "—") + '</div>'
                    + '<div class="act-slots">' + slotsHtml + '</div>'
          + '</article>';
      }).join("");
    }

    function openActivityForm(rowIndex) {
      if (!currentUserIsAdmin) { alert("只有內閣可以新增或修改拍攝活動"); return; }
      if (!activityModal) activityModal = new bootstrap.Modal(document.getElementById("activityModal"));
      document.getElementById("actRowIndex").value = rowIndex || "";
      document.getElementById("activityModalTitle").innerText = rowIndex ? "編輯拍攝活動" : "新增拍攝活動";
      var item = activityData.find(function(a) { return a.rowIndex == rowIndex; }) || {};
      document.getElementById("actItem").value = item.item || "";
      document.getElementById("actName").value = item.name || "";
      document.getElementById("actNotes").value = item.notes || "";
      document.getElementById("slotsContainer").innerHTML = "";
      slotCounter = 0;
      (item.slots || []).forEach(function(s) { addSlot(s); });
      if (!(item.slots || []).length) addSlot();
      activityModal.show();
    }


    function parseSlotDate(raw) {
      var text = String(raw || "").trim();
      var out = { date: "", start: "", end: "" };
      if (!text) return out;
      var dateMatch = text.match(/(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/);
      if (dateMatch) {
        out.date = dateMatch[1] + "-" + String(dateMatch[2]).padStart(2, "0") + "-" + String(dateMatch[3]).padStart(2, "0");
      }
      var timeMatch = text.match(/(\d{1,2}:\d{2})\s*[-–~至]\s*(\d{1,2}:\d{2})/);
      if (timeMatch) {
        out.start = timeMatch[1].padStart(5, "0");
        out.end = timeMatch[2].padStart(5, "0");
      }
      return out;
    }

    function addSlot(data) {
      data = data || {};
      var id = ++slotCounter;
      var leaders = Array.isArray(data.leaders) ? data.leaders : (data.leader ? [data.leader] : []);
      var coords = Array.isArray(data.coordinators) ? data.coordinators : (data.coordinator ? [data.coordinator] : []);

      var leaderOpts = (membersList || []).map(function(m) {
        return '<option value="' + m + '"' + (leaders.indexOf(m) !== -1 ? ' selected' : '') + '>' + m + '</option>';
      }).join("");
      var adminList = (window.adminNamesList && window.adminNamesList.length) ? window.adminNamesList : (membersList || []);
      var coordOpts = adminList.map(function(m) {
        return '<option value="' + m + '"' + (coords.indexOf(m) !== -1 ? ' selected' : '') + '>' + m + '</option>';
      }).join("");

      var html = '<div class="slot-block" data-slot="' + id + '">'
        + '<div class="slot-head"><span>時段</span>'
        + '<button type="button" onclick="this.closest(\'.slot-block\').remove()">移除</button></div>'
        + '<div class="slot-time-row">'
        + '<input type="date" class="slot-date-picker">'
        + '<input type="time" class="slot-time-start">'
        + '<input type="time" class="slot-time-end">'
        + '</div>'
        + '<div class="slot-field"><div class="slot-label">負責成員 <span class="count-leaders">0人</span></div>'
        + '<select class="slot-leader-select" multiple>' + leaderOpts + '</select></div>'
        + '<div class="slot-field"><div class="slot-label">成員統籌 <span class="count-coords">0人</span></div>'
        + '<select class="slot-coord-select" multiple>' + coordOpts + '</select></div>'
        + '<div class="slot-field">'
        + '<div class="slot-label">公假（所有人統一）</div>'
        + '<div class="slot-leave">'
        + '<span>第</span>'
        + '<input type="number" class="slot-leave-unified-start" min="1" max="8" placeholder="1" value="' + (data.leaveStart || "") + '">'
        + '<span>至</span>'
        + '<input type="number" class="slot-leave-unified-end" min="1" max="8" placeholder="8" value="' + (data.leaveEnd || "") + '">'
        + '<span>節</span>'
        + '</div></div>'
        + '</div>';

      document.getElementById("slotsContainer").insertAdjacentHTML("beforeend", html);
      var block = document.querySelector('.slot-block[data-slot="' + id + '"]');
      if (block) {
        var parsed = parseSlotDate(data.date || "");
        var dateEl = block.querySelector(".slot-date-picker");
        var startEl = block.querySelector(".slot-time-start");
        var endEl = block.querySelector(".slot-time-end");
        if (dateEl) dateEl.value = parsed.date;
        if (startEl) startEl.value = parsed.start;
        if (endEl) endEl.value = parsed.end;
        block.querySelectorAll(".slot-leader-select, .slot-coord-select").forEach(function(sel) {
          new Choices(sel, {
            removeItemButton: true,
            searchEnabled: true,
            searchPlaceholderValue: '搜尋 ...',
            noResultsText: '無結果',
            noChoicesText: '無選項',
            itemSelectText: '',
            position: 'bottom',
            shouldSort: false
          });
          sel.addEventListener('change', function() { updateAllCounts(block); });
        });
        updateAllCounts(block);
      }
    }

    function togglePeriod(btn) {
      var container = btn.closest(".period-btns");
      if (!container) return;
      var name = container.getAttribute("data-name");
      var block = btn.closest(".slot-block");
      var startInput = block.querySelector('.slot-leave-start[data-name="' + name + '"]');
      var endInput = block.querySelector('.slot-leave-end[data-name="' + name + '"]');
      var period = Number(btn.getAttribute("data-period"));
      var start = Number(startInput.value) || 0;
      var end = Number(endInput.value) || 0;

      if (!start) {
        startInput.value = period;
        endInput.value = period;
      } else if (period < start) {
        startInput.value = period;
      } else if (period > end) {
        endInput.value = period;
      } else {
        // 點中間則重設
        startInput.value = period;
        endInput.value = period;
      }
      // 更新按鈕樣式
      var s = Number(startInput.value);
      var e = Number(endInput.value);
      container.querySelectorAll(".period-btn").forEach(function(b) {
        var p = Number(b.getAttribute("data-period"));
        if (p >= s && p <= e) {
          b.className = "btn btn-sm btn-primary period-btn";
        } else {
          b.className = "btn btn-sm btn-outline-secondary period-btn";
        }
      });
    }

    function updateSlotCount(el) {
      var block = el.closest(".slot-block");
      if (block) updateAllCounts(block);
    }
    function updateAllCounts(block) {
      var lSel = block.querySelector(".slot-leader-select");
      var cSel = block.querySelector(".slot-coord-select");
      var l = lSel ? (lSel.selectedOptions ? lSel.selectedOptions.length : 0) : 0;
      var c = cSel ? (cSel.selectedOptions ? cSel.selectedOptions.length : 0) : 0;
      var v = block.querySelectorAll(".slot-leave-check:checked").length;
      var elL = block.querySelector(".count-leaders");
      var elC = block.querySelector(".count-coords");
      var elV = block.querySelector(".count-leave");
      if (elL) elL.innerText = l + "人";
      if (elC) elC.innerText = c + "人";
      if (elV) elV.innerText = v + "人";
    }

    function saveActivityForm() {
      var slots = [];
      document.querySelectorAll(".slot-block").forEach(function(block) {
        var leaders = [];
        var lSel = block.querySelector(".slot-leader-select");
        if (lSel) Array.from(lSel.selectedOptions).forEach(function(opt) { leaders.push(opt.value); });
        var coordinators = [];
        var cSel = block.querySelector(".slot-coord-select");
        if (cSel) Array.from(cSel.selectedOptions).forEach(function(opt) { coordinators.push(opt.value); });
        var leaveStart = (block.querySelector(".slot-leave-unified-start") || {}).value || "";
        var leaveEnd = (block.querySelector(".slot-leave-unified-end") || {}).value || "";
        slots.push({
          date: (function() {
            var picker = (block.querySelector(".slot-date-picker") || {}).value || "";
            var tStart = (block.querySelector(".slot-time-start") || {}).value || "";
            var tEnd = (block.querySelector(".slot-time-end") || {}).value || "";
            if (!picker && !tStart && !tEnd) return "";
            var period = (tStart || tEnd) ? ((tStart || "") + "-" + (tEnd || "")) : "";
            return [picker, period].filter(Boolean).join(" ");
          })(),
          leaders: leaders,
          coordinators: coordinators,
          leaveStart: leaveStart,
          leaveEnd: leaveEnd
        });
      });
      var payload = {
        rowIndex: document.getElementById("actRowIndex").value,
        item: document.getElementById("actItem").value,
        name: document.getElementById("actName").value,
        notes: document.getElementById("actNotes").value,
        slots: slots
      };
      startLoading("正在儲存...");
      callAppsScript("saveActivity", actorPayload(payload)).then(function(res) {
        finishLoading();
        alert(res && res.message ? res.message : "完成");
        if (res && res.success) {
          if (activityModal) activityModal.hide();
          setTimeout(function() { loadActivities(); }, 200);
        }
      }).catch(function(err) {
        finishLoading();
        alert("儲存失敗：" + err);
      });
    }

    function deleteActivityItem(rowIndex) {
      if (!confirm("確定刪除這筆拍攝活動？")) return;
      startLoading("正在刪除...");
      callAppsScript("deleteActivity", actorPayload({ rowIndex: rowIndex })).then(function(res) {
        finishLoading();
        alert(res && res.message ? res.message : "完成");
        if (res && res.success) loadActivities();
      }).catch(function(err) {
        finishLoading();
        alert("刪除失敗：" + err);
      });
    }

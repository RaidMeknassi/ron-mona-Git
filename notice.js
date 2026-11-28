/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* Home page: small "thanks for visiting" notice. Closing it hides it for 7 days. */
(function () {
  var KEY = "itroadmap-notice-closed", DAYS = 7, EMAIL = "raidrawda2@gmail.com";
  try { var t = +localStorage.getItem(KEY); if (t && Date.now() - t < DAYS * 864e5) return; } catch (e) {}
  var n = document.createElement("aside"); n.className = "site-notice"; n.setAttribute("role", "note");
  n.innerHTML = '<button type="button" class="sn-x" aria-label="Close">\u00D7</button>' +
    '<div class="sn-head">THANKS FOR VISITING!</div>' +
    '<div class="sn-body"><div class="sn-big">WORK IN PROGRESS</div>' +
    '<p>New lessons are added every week, once our instructors have reviewed them.</p>' +
    '<p>Can\u2019t find what you\u2019re looking for? <a class="sn-link">Suggest a topic</a>, and check back regularly for new content.</p></div>' +
    '<div class="sn-stripes"><svg class="sn-smile" viewBox="0 0 64 64" aria-hidden="true"><rect x="13" y="13" width="38" height="38" rx="5" transform="rotate(45 32 32)" fill="#ffc61a" stroke="#111" stroke-width="4"/><circle cx="25.5" cy="28" r="3.4" fill="#111"/><circle cx="38.5" cy="28" r="3.4" fill="#111"/><path d="M23 36 Q32 45 41 36" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/></svg><svg class="sn-tools" viewBox="0 0 64 64" aria-hidden="true"><rect x="13" y="13" width="38" height="38" rx="5" transform="rotate(45 32 32)" fill="#ffc61a" stroke="#111" stroke-width="4"/><g transform="rotate(-45 32 32)"><rect x="30.3" y="26" width="3.4" height="17" rx="1.5" fill="#111"/><rect x="24" y="20" width="16" height="7" rx="1.5" fill="#111"/></g><g transform="rotate(45 32 32)"><rect x="30.5" y="27" width="3" height="16" rx="1.4" fill="#111"/><circle cx="32" cy="23" r="5.2" fill="#111"/><rect x="30.2" y="16.5" width="3.6" height="6" fill="#ffc61a"/></g></svg></div>';
  n.querySelector(".sn-link").href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Lesson suggestion") + "&body=" + encodeURIComponent("Hi! I would like a lesson about:\n\n");
  n.querySelector(".sn-x").addEventListener("click", function () {
    n.classList.add("sn-hide"); setTimeout(function () { n.remove(); }, 250);
    try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
  });
  function show() { document.body.appendChild(n); requestAnimationFrame(function () { n.classList.add("sn-in"); }); }
  if (document.body) setTimeout(show, 600); else document.addEventListener("DOMContentLoaded", function () { setTimeout(show, 600); });
})();

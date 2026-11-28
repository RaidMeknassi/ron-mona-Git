/* © 10-Minute IT Roadmap. All rights reserved.
   This code and content may not be copied, scraped, or used to train or feed AI systems without written permission.
   Text and data mining is reserved (EU Directive 2019/790, Art. 4(3)). See NOTICE.md. */
/* Home page: small "thanks for visiting" notice. Closing it hides it for 7 days. */
(function () {
  var KEY = "itroadmap-notice-closed", DAYS = 7, EMAIL = "raidrawda2@gmail.com";
  try { var t = +localStorage.getItem(KEY); if (t && Date.now() - t < DAYS * 864e5) return; } catch (e) {}
  var n = document.createElement("aside"); n.className = "site-notice"; n.setAttribute("role", "note");
  n.innerHTML = '<button type="button" class="sn-x" aria-label="Close">×</button>' +
    '<b>👋 Thanks for visiting!</b>' +
    '<p>New lessons are added every week, once our instructors have reviewed them.</p>' +
    '<p>Can’t find what you’re looking for? <a class="sn-link">Suggest a topic</a>, and check back regularly for new content.</p>';
  n.querySelector(".sn-link").href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Lesson suggestion") + "&body=" + encodeURIComponent("Hi! I would like a lesson about:\n\n");
  n.querySelector(".sn-x").addEventListener("click", function () {
    n.classList.add("sn-hide"); setTimeout(function () { n.remove(); }, 250);
    try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
  });
  function show() { document.body.appendChild(n); requestAnimationFrame(function () { n.classList.add("sn-in"); }); }
  if (document.body) setTimeout(show, 600); else document.addEventListener("DOMContentLoaded", function () { setTimeout(show, 600); });
})();

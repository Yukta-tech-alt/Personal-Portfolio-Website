document.addEventListener("DOMContentLoaded", function () {
  // ---- Dark mode (remembered) ----
  var body = document.body;
  var toggle = document.getElementById("themeToggle");
  try {
    if (localStorage.getItem("theme") === "dark") body.classList.add("dark");
  } catch (e) {}
  function setIcon() {
    if (toggle) toggle.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
  }
  setIcon();
  if (toggle) {
    toggle.addEventListener("click", function () {
      body.classList.toggle("dark");
      try { localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light"); } catch (e) {}
      setIcon();
    });
  }

  // ---- Mobile menu ----
  var menuBtn = document.getElementById("menuBtn");
  var menu = document.getElementById("menu");
  if (menuBtn) menuBtn.addEventListener("click", function () { menu.classList.toggle("open"); });

  // ---- Typing effect (home page) ----
  var typed = document.getElementById("typed");
  if (typed) {
    var roles = ["Computer Science Student", "Web Developer", "Problem Solver", "Lifelong Learner"];
    var r = 0, c = 0, del = false;
    (function tick() {
      var word = roles[r];
      typed.textContent = word.substring(0, c);
      if (!del && c < word.length) c++;
      else if (!del) { del = true; return setTimeout(tick, 1200); }
      else if (c > 0) c--;
      else { del = false; r = (r + 1) % roles.length; }
      setTimeout(tick, del ? 40 : 90);
    })();
  }

  // ---- Fade-in + skill bars on scroll ----
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        e.target.querySelectorAll(".bar span").forEach(function (b) {
          b.style.width = b.dataset.w;
        });
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".fade").forEach(function (el) { observer.observe(el); });
  document.querySelectorAll(".bar span").forEach(function (b) { b.style.setProperty("--w", b.dataset.w); });

  // ---- Count-up stats ----
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = +el.dataset.count, n = 0;
    var step = Math.max(1, Math.ceil(target / 40));
    var t = setInterval(function () {
      n += step;
      if (n >= target) { n = target; clearInterval(t); }
      el.textContent = n + (el.dataset.suffix || "");
    }, 30);
  });

  // ---- Print resume ----
  var printBtn = document.getElementById("printBtn");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

  // ---- Contact form validation ----
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      function check(id, test, msg) {
        var input = document.getElementById(id);
        var err = document.getElementById(id + "Err");
        if (!test(input.value.trim())) { err.textContent = msg; ok = false; }
        else err.textContent = "";
      }
      check("name", function (v) { return v.length >= 2; }, "Please enter your name.");
      check("email", function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, "Enter a valid email address.");
      check("message", function (v) { return v.length >= 10; }, "Message should be at least 10 characters.");
      var msg = document.getElementById("formMsg");
      if (ok) {
        msg.textContent = "✅ Thank you! Your message has been recorded (demo form).";
        form.reset();
      } else {
        msg.textContent = "";
      }
    });
  }
});

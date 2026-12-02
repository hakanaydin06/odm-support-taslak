// 1) Mobil menü: düğme menüyü açıp kapatır; bağlantıya tıklanınca ya da Esc ile kapanır.
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  toggle.addEventListener("click", function () {
    setOpen(!nav.classList.contains("is-open"));
  });
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });
})();

// 2) Teklif formu: sunucu tarafı yok. Form, alanları düzgün bir e-posta taslağına
//    dönüştürüp ziyaretçinin posta programını açar.
(function () {
  var form = document.querySelector(".quote-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var lines = [];
    var topic = "";
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || !el.value) return;
      if (el.tagName === "SELECT") topic = el.value;
      lines.push(el.name + ": " + el.value);
    });
    var subject = form.dataset.subject + (topic ? " – " + topic : "");
    window.location.href = "mailto:" + form.dataset.mailto +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n\n"));
  });
})();

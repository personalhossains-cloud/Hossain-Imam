/* Contact form: validation + honest mailto / WhatsApp submission.
   This is a frontend-only site: nothing is sent to or stored on a
   server. Submitting opens the visitor's own email app (mailto)
   or WhatsApp with the message pre-filled. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;
    var settings = window.AMStore.get("settings");
    var feedback = form.querySelector(".form-feedback");

    /* Pre-select service/plan when arriving from a card link */
    var params = new URLSearchParams(location.search);
    var serviceSelect = form.querySelector("[name='service']");
    var wanted = params.get("service") || params.get("plan");
    if (serviceSelect && wanted) {
      Array.prototype.forEach.call(serviceSelect.options, function (opt) {
        if (opt.value === wanted || opt.textContent.indexOf(wanted) > -1) serviceSelect.value = opt.value;
      });
    }

    function setError(field, message) {
      var wrap = field.closest(".field");
      wrap.classList.toggle("invalid", !!message);
      var msg = wrap.querySelector(".error-msg");
      if (msg && message) msg.textContent = message;
      field.setAttribute("aria-invalid", message ? "true" : "false");
      return !message;
    }
    function validate() {
      var ok = true;
      var name = form.querySelector("[name='name']");
      var email = form.querySelector("[name='email']");
      var subject = form.querySelector("[name='subject']");
      var details = form.querySelector("[name='details']");
      ok = setError(name, name.value.trim().length >= 2 ? "" : "Please enter your full name.") && ok;
      ok = setError(email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())
        ? "" : "Please enter a valid email address.") && ok;
      ok = setError(subject, subject.value.trim() ? "" : "Please add a subject.") && ok;
      ok = setError(details, details.value.trim().length >= 10
        ? "" : "Tell me a little more about your project (10+ characters).") && ok;
      return ok;
    }
    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.addEventListener("input", function () { setError(field, ""); });
    });

    function compose() {
      var get = function (n) { var el = form.querySelector("[name='" + n + "']"); return el ? el.value.trim() : ""; };
      return {
        subject: get("subject"),
        body: "Hi Hossain,\n\n" + get("details") + "\n\n—\nName: " + get("name") +
          "\nEmail: " + get("email") + "\nService: " + get("service") + "\nBudget: " + get("budget")
      };
    }
    function showFeedback(type, text) {
      feedback.className = "form-feedback " + type;
      feedback.textContent = text;
      feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) {
        showFeedback("error", "Please fix the highlighted fields and try again.");
        return;
      }
      var msg = compose();
      window.location.href = "mailto:" + settings.email +
        "?subject=" + encodeURIComponent(msg.subject) + "&body=" + encodeURIComponent(msg.body);
      showFeedback("success", "Your email app should now open with the message ready to send. " +
        "Nothing was sent to a server — this demo site has no backend, so please press Send in your email app.");
    });

    var waBtn = form.querySelector("[data-whatsapp-submit]");
    if (waBtn) waBtn.addEventListener("click", function () {
      if (!validate()) {
        showFeedback("error", "Please fix the highlighted fields and try again.");
        return;
      }
      var msg = compose();
      var number = String(settings.whatsapp || "").replace(/[^0-9]/g, "");
      window.open("https://wa.me/" + number + "?text=" +
        encodeURIComponent(msg.subject + "\n\n" + msg.body), "_blank", "noopener");
      showFeedback("success", "WhatsApp should now open with your message pre-filled — press Send there to deliver it.");
    });
  });
})();

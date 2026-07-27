/* =========================================================
   KPK GLASS — CONTACT FORM
   Client-side validation. Submits via mailto so the form
   works on static hosting with no backend required.
   ========================================================= */
(function(){
  "use strict";

  document.addEventListener("DOMContentLoaded", function(){
    var form = document.getElementById("contact-form");
    if(!form) return;

    var msg = document.getElementById("form-msg");

    function showMsg(text, type){
      if(!msg) return;
      msg.textContent = text;
      msg.className = "form-msg show " + type;
    }

    function isValidEmail(value){
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    form.addEventListener("submit", function(e){
      e.preventDefault();

      var name = form.querySelector("#name");
      var email = form.querySelector("#email");
      var phone = form.querySelector("#phone");
      var service = form.querySelector("#service");
      var message = form.querySelector("#message");

      if(!name.value.trim() || !email.value.trim() || !message.value.trim()){
        showMsg("Please fill in your name, email, and message.", "err");
        return;
      }
      if(!isValidEmail(email.value.trim())){
        showMsg("Please enter a valid email address.", "err");
        return;
      }

      var subject = encodeURIComponent("Quote Request - " + (service ? service.value : "General Enquiry"));
      var bodyLines = [
        "Name: " + name.value.trim(),
        "Email: " + email.value.trim(),
        "Phone: " + (phone ? phone.value.trim() : ""),
        "Service: " + (service ? service.value : ""),
        "",
        message.value.trim()
      ];
      var body = encodeURIComponent(bodyLines.join("\n"));

      window.location.href = "mailto:info@kpkglass.com?subject=" + subject + "&body=" + body;

      showMsg("Thank you! Your email client should now open with your message ready to send.", "ok");
      form.reset();
    });
  });
})();

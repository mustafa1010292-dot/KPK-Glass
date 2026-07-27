/* =========================================================
   KPK GLASS — MOBILE MENU
   ========================================================= */
(function(){
  "use strict";

  document.addEventListener("DOMContentLoaded", function(){
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".main-nav");
    if(!toggle || !nav) return;

    function closeMenu(){
      toggle.classList.remove("is-open");
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function(){
      var isOpen = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function(link){
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function(e){
      if(e.key === "Escape"){ closeMenu(); }
    });

    document.addEventListener("click", function(e){
      if(nav.classList.contains("is-open") && !nav.contains(e.target) && !toggle.contains(e.target)){
        closeMenu();
      }
    });
  });
})();

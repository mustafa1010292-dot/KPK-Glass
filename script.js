/* =========================================================
   KPK GLASS — CORE SCRIPT
   Sticky header state, scroll-reveal animations, back-to-top
   ========================================================= */
(function(){
  "use strict";

  document.addEventListener("DOMContentLoaded", function(){

    /* Sticky header */
    var header = document.querySelector(".site-header");
    function handleScrollState(){
      if(!header) return;
      if(window.scrollY > 40){
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }
    handleScrollState();
    window.addEventListener("scroll", handleScrollState, {passive:true});

    /* Scroll-reveal */
    var revealEls = document.querySelectorAll(".reveal");
    if("IntersectionObserver" in window && revealEls.length){
      var observer = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting){
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      }, {threshold:0.15});
      revealEls.forEach(function(el){observer.observe(el);});
    } else {
      revealEls.forEach(function(el){el.classList.add("in");});
    }

    /* Back to top */
    var topBtn = document.querySelector(".fab-top");
    if(topBtn){
      window.addEventListener("scroll", function(){
        if(window.scrollY > 500){ topBtn.classList.add("show"); }
        else{ topBtn.classList.remove("show"); }
      }, {passive:true});
      topBtn.addEventListener("click", function(){
        window.scrollTo({top:0, behavior:"smooth"});
      });
    }

    /* Footer year */
    var yearEl = document.getElementById("year");
    if(yearEl){ yearEl.textContent = new Date().getFullYear(); }

    /* Active nav link based on current page */
    var path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".main-nav a").forEach(function(link){
      var href = link.getAttribute("href");
      if(href === path){ link.classList.add("active"); }
    });

    /* Subtle parallax tilt on hero glass pane */
    var pane = document.querySelector(".hero-pane");
    if(pane){
      window.addEventListener("mousemove", function(e){
        var x = (e.clientX / window.innerWidth - 0.5) * 10;
        var y = (e.clientY / window.innerHeight - 0.5) * 10;
        pane.style.transform = "translateY(-50%) rotate(-6deg) rotateX(" + (-y) + "deg) rotateY(" + x + "deg)";
      }, {passive:true});
    }

  });
})();

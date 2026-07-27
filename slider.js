/* =========================================================
   KPK GLASS — HERO SLIDER
   ========================================================= */
(function(){
  "use strict";

  document.addEventListener("DOMContentLoaded", function(){
    var slider = document.querySelector(".hero-slider");
    if(!slider) return;

    var slides = Array.prototype.slice.call(slider.querySelectorAll(".hero-slide"));
    var dotsWrap = document.querySelector(".hero-dots");
    if(slides.length <= 1) return;

    var current = 0;
    var intervalTime = 5500;
    var timer;

    /* Build dots */
    slides.forEach(function(_, i){
      var dot = document.createElement("button");
      if(i === 0) dot.classList.add("is-active");
      dot.setAttribute("aria-label", "Show slide " + (i+1));
      dot.addEventListener("click", function(){ goTo(i); resetTimer(); });
      if(dotsWrap) dotsWrap.appendChild(dot);
    });
    var dots = dotsWrap ? Array.prototype.slice.call(dotsWrap.children) : [];

    function goTo(index){
      slides[current].classList.remove("is-active");
      if(dots[current]) dots[current].classList.remove("is-active");
      current = (index + slides.length) % slides.length;
      slides[current].classList.add("is-active");
      if(dots[current]) dots[current].classList.add("is-active");
    }

    function next(){ goTo(current + 1); }

    function resetTimer(){
      clearInterval(timer);
      timer = setInterval(next, intervalTime);
    }

    resetTimer();
  });
})();

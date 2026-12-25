/* Hide the banner text overlay ONLY while the FIRST banner slide is the one
   currently being shown.

   kenburns.js keeps the "fx" (visible) class on a slide for ~2 ticks before
   removing it, so at any moment more than one slide can carry "fx". Checking
   "does the first slide have fx?" is therefore wrong — it stays true while the
   SECOND banner is already showing, hiding the text one slide too long.

   Correct approach: track the slide that MOST RECENTLY gained the "fx" class
   (that is the one kenburns just switched to / the visually top slide). Hide
   the text only when that most-recently-activated slide is the first slide.

   kenburns also overwrites a slide's className to exactly "gbslide fx", wiping
   any marker class, so we identify the first slide by POSITION, not by class. */
(function () {
  function initBannerTextToggle() {
    var shows = document.querySelectorAll('#gbslideshow, #gbslideshow-res');
    if (!shows.length) return;

    for (var i = 0; i < shows.length; i++) {
      (function (show) {
        var wrapper = show.parentNode; // .slider-wrapper
        while (wrapper && (!wrapper.className || String(wrapper.className).indexOf('slider-wrapper') === -1)) {
          wrapper = wrapper.parentNode;
        }
        if (!wrapper) return;
        var textEl = wrapper.querySelector('.banner-text-wrapper');
        if (!textEl) return;

        var slides = show.getElementsByClassName('gbslide');
        if (!slides.length) return;
        var firstSlide = slides[0];

        function hasFx(el) {
          return (' ' + el.className + ' ').indexOf(' fx ') !== -1;
        }

        // Which slide was most recently activated (gained "fx")
        var lastActivated = hasFx(firstSlide) ? firstSlide : null;
        // Seed: if some other slide already has fx at start, pick the last one
        for (var k = 0; k < slides.length; k++) {
          if (hasFx(slides[k])) lastActivated = slides[k];
        }

        function apply() {
          if (lastActivated === firstSlide) {
            if (textEl.className.indexOf('banner-text-hidden') === -1) {
              textEl.className += ' banner-text-hidden';
            }
          } else {
            textEl.className = textEl.className.replace(/\s*banner-text-hidden/g, '');
          }
        }

        function onMutations(mutations) {
          for (var m = 0; m < mutations.length; m++) {
            var target = mutations[m].target;
            if (hasFx(target)) {
              // This slide just became (or still is) visible; it's the newest active one
              lastActivated = target;
            }
          }
          apply();
        }

        if (window.MutationObserver) {
          var observer = new MutationObserver(onMutations);
          for (var j = 0; j < slides.length; j++) {
            observer.observe(slides[j], { attributes: true, attributeFilter: ['class'] });
          }
        } else {
          // Fallback: poll and treat the last slide carrying fx as the active one
          setInterval(function () {
            for (var p = 0; p < slides.length; p++) {
              if (hasFx(slides[p])) lastActivated = slides[p];
            }
            apply();
          }, 300);
        }

        apply();
        setTimeout(apply, 100);
      })(shows[i]);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBannerTextToggle);
  } else {
    initBannerTextToggle();
  }
})();

/* Projects photo slider.
   - Moves to the next photo every 5 seconds, looping back to the first after the last,
     and keeps moving when the mouse is over it.
   - Previous/next buttons, left/right arrow keys and swiping.
   - Pauses while the photo or its arrows have keyboard focus.
   - Pauses after someone uses an arrow or swipes, and resumes 10 seconds later.
   - No autoplay when the device is set to reduce motion.
   Without JavaScript the photos can still be scrolled or swiped sideways. */
(function () {
  var root = document.querySelector('[data-slider]');
  if (!root) return;

  var stage = root.querySelector('.slider__stage');
  var viewport = root.querySelector('.slider__viewport');
  var slides = Array.prototype.slice.call(root.querySelectorAll('.slider__slide'));
  var prev = root.querySelector('.slider__prev');
  var next = root.querySelector('.slider__next');
  var status = root.querySelector('.slider__status');
  if (!stage || !viewport || !slides.length || !prev || !next) return;

  var INTERVAL = 5000;        // time each photo is shown
  var RESUME_AFTER = 10000;   // pause after an arrow click, key press or swipe
  var DURATION = 900;         // length of the gentle slide transition

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var current = 0;
  var keyboardFocus = false;
  var interactionPause = false;
  var timer = null;
  var resumeTimer = null;
  var animating = false;

  function currentIndex() {
    var width = viewport.clientWidth || 1;
    return Math.max(0, Math.min(slides.length - 1, Math.round(viewport.scrollLeft / width)));
  }

  /* Make sure the photo after the target is loading before it is needed. */
  function preload(index) {
    var img = slides[(index + 1) % slides.length].querySelector('img');
    if (img && img.loading === 'lazy') img.loading = 'eager';
  }

  function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

  function scrollToIndex(index, instant) {
    var target = index * viewport.clientWidth;
    if (instant || reduceMotion.matches) {
      viewport.scrollLeft = target;
      return;
    }
    /* Animate by hand for a slower, gentler movement than the browser's default smooth scroll.
       Scroll snapping is switched off during the animation so it doesn't fight it. */
    var start = viewport.scrollLeft;
    var distance = target - start;
    var startTime = null;
    animating = true;
    viewport.style.scrollSnapType = 'none';
    function step(time) {
      if (startTime === null) startTime = time;
      var t = Math.min(1, (time - startTime) / DURATION);
      viewport.scrollLeft = start + distance * easeInOut(t);
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else {
        viewport.style.scrollSnapType = '';
        animating = false;
      }
    }
    window.requestAnimationFrame(step);
  }

  /* Looping round (last to first, or first to last) fades out and back in,
     rather than racing back past every photo. */
  function fadeTo(index) {
    animating = true;
    viewport.style.transition = 'opacity 0.45s ease';
    viewport.style.opacity = '0';
    window.setTimeout(function () {
      scrollToIndex(index, true);
      viewport.style.opacity = '1';
      window.setTimeout(function () { viewport.style.transition = ''; animating = false; }, 450);
    }, 450);
  }

  function go(index, announce) {
    var from = currentIndex();
    current = (index + slides.length) % slides.length;
    preload(current);
    var wraps = Math.abs(current - from) > 1;
    if (wraps && !reduceMotion.matches) fadeTo(current);
    else scrollToIndex(current, false);
    if (announce && status) {
      status.textContent = slides[current].querySelector('figcaption').textContent;
    }
  }

  function autoplayAllowed() { return !reduceMotion.matches; }

  function isPaused() {
    return !autoplayAllowed() || keyboardFocus || interactionPause || document.hidden;
  }

  /* Screen readers hear the caption when someone moves the slider themselves,
     but not every 5 seconds while it moves on its own. */
  function updateLive() {
    if (status) status.setAttribute('aria-live', isPaused() ? 'polite' : 'off');
  }

  function schedule() {
    window.clearTimeout(timer);
    timer = null;
    updateLive();
    if (isPaused()) return;
    timer = window.setTimeout(function () {
      if (!isPaused()) go(currentIndex() + 1, false);
      schedule();
    }, INTERVAL);
  }

  /* An arrow click, arrow key or swipe pauses the slideshow, then it resumes after 10 seconds. */
  function pauseForInteraction() {
    interactionPause = true;
    window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(function () {
      interactionPause = false;
      schedule();
    }, RESUME_AFTER);
    schedule();
  }

  prev.addEventListener('click', function () { pauseForInteraction(); go(currentIndex() - 1, true); });
  next.addEventListener('click', function () { pauseForInteraction(); go(currentIndex() + 1, true); });

  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); pauseForInteraction(); go(currentIndex() - 1, true); }
    if (e.key === 'ArrowRight') { e.preventDefault(); pauseForInteraction(); go(currentIndex() + 1, true); }
  });

  /* Pause while the photo or its arrows have keyboard focus (not after a mouse click). */
  stage.addEventListener('focusin', function (e) {
    var visible = true;
    try { visible = e.target.matches(':focus-visible'); } catch (err) { /* older browsers */ }
    keyboardFocus = visible;
    schedule();
  });
  stage.addEventListener('focusout', function (e) {
    if (!stage.contains(e.relatedTarget)) { keyboardFocus = false; schedule(); }
  });

  /* Swiping (touch) or a sideways trackpad scroll counts as an interaction. */
  viewport.addEventListener('touchstart', pauseForInteraction, { passive: true });
  viewport.addEventListener('wheel', function (e) {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) pauseForInteraction();
  }, { passive: true });

  /* Keep track of the photo showing after a swipe, so resizing keeps it in place. */
  var ticking = false;
  viewport.addEventListener('scroll', function () {
    if (ticking || animating) return;
    ticking = true;
    window.requestAnimationFrame(function () { current = currentIndex(); ticking = false; });
  }, { passive: true });

  window.addEventListener('resize', function () { scrollToIndex(current, true); });

  /* Don't move while the browser tab is hidden. */
  document.addEventListener('visibilitychange', schedule);

  /* Stop or start autoplay if the reduce-motion setting changes. */
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', schedule);
  else if (reduceMotion.addListener) reduceMotion.addListener(schedule);

  root.classList.add('slider--ready');
  schedule();
})();

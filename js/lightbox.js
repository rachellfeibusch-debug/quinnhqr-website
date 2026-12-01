/* Project gallery lightbox. Without JavaScript, each photo link simply opens the full-size image. */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.gallery a'));
  var box = document.getElementById('lightbox');
  if (!links.length || !box || typeof box.showModal !== 'function') return;

  var img = box.querySelector('img');
  var caption = box.querySelector('.lightbox__caption');
  var current = 0;
  var opener = null;

  function show(index) {
    current = (index + links.length) % links.length;
    var link = links[current];
    var thumb = link.querySelector('img');
    img.src = link.getAttribute('href');
    img.alt = thumb.getAttribute('alt');
    img.width = link.dataset.width;
    img.height = link.dataset.height;
    caption.textContent = link.dataset.caption + ' (' + (current + 1) + ' of ' + links.length + ')';
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      opener = link;
      show(i);
      box.showModal();
    });
  });

  box.querySelector('.lightbox__prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.lightbox__next').addEventListener('click', function () { show(current + 1); });
  box.querySelector('.lightbox__close').addEventListener('click', function () { box.close(); });

  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
  });

  /* Clicking the dark area around the photo closes the lightbox. */
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.classList.contains('lightbox__stage')) box.close();
  });

  box.addEventListener('close', function () {
    img.removeAttribute('src');
    if (opener) links[current].focus();
  });
})();

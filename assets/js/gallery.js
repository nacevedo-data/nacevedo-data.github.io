// Galerías de dashboards: flechas, puntos y teclado. Sin avance automático.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.project-gallery').forEach(function (gallery) {
    var slides = gallery.querySelectorAll('.slide');
    var dots = gallery.querySelectorAll('.dot');
    var current = 0;

    function goTo(n) {
      slides[current].classList.remove('active');
      if (dots[current]) dots[current].classList.remove('active');
      current = (n + slides.length) % slides.length;
      slides[current].classList.add('active');
      if (dots[current]) dots[current].classList.add('active');
    }

    gallery.querySelector('.prev').addEventListener('click', function () { goTo(current - 1); });
    gallery.querySelector('.next').addEventListener('click', function () { goTo(current + 1); });
    dots.forEach(function (d) {
      d.addEventListener('click', function () { goTo(+d.dataset.index); });
    });
    gallery.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') goTo(current - 1);
      if (e.key === 'ArrowRight') goTo(current + 1);
    });
  });
});

document.addEventListener('DOMContentLoaded', function () {

  document.querySelectorAll('[data-switch-to]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = this.getAttribute('data-switch-to');
      var targetTab = document.getElementById(targetId);
      if (targetTab && window.bootstrap) {
        var tab = new bootstrap.Tab(targetTab);
        tab.show();
      }
    });
  });

  var tendrils = document.querySelector('.tendril-wrap');
  var reduceMotion = !window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (tendrils && !reduceMotion) {
    document.addEventListener('mousemove', function (e) {
      var x = (e.clientX / window.innerWidth - 0.5) * 10;
      var y = (e.clientY / window.innerHeight - 0.5) * 10;
      tendrils.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    });
  }

  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

});

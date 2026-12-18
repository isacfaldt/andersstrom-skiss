(function () {
  'use strict';

  /* Mobile nav */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* Soft reveal on scroll */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  /* Bookshelf. All text below is taken from andersstrom.se. */
  var BOOKS = {
    investeringsboken: {
      title: 'Investeringsboken, din guide till ekonomiskt oberoende',
      meta: 'Lind & Co · Ny utökad utgåva 2023',
      press: 'Långsäljare, tredje tryckningen. Boken fortsätter att sälja i backlist, vilket är ovanligt på dagens nyhetsinriktade bokmarknad.',
      href: 'bocker.html#investeringsboken'
    },
    kamprad: {
      title: 'Fenomenet Ingvar Kamprad, en bok om hans liv',
      meta: 'Ekerlids förlag · 2018',
      press: '”Dåligt självförtroende drev Kamprad.” <em>DI Weekend</em>',
      href: 'bocker.html#kamprad'
    },
    familjer: {
      title: 'Sveriges mäktigaste familjer, företagen, människorna, pengarna',
      meta: 'Lind & Co · 2017',
      press: '”Sveriges rikaste familjer kartlagda.” <em>Dagens Nyheter</em>',
      href: 'bocker.html#familjer'
    },
    pantbanken: {
      title: 'Ovärderliga värderingar. Pantbanken Sverige, de första 150 åren',
      meta: 'Pantbanken Sverige och RBK · 2016',
      press: 'Manus av Anders Ström. Fakta varvas med minnen och berättelser om ett anrikt pantbanksföretags framväxt.',
      href: 'bocker.html#pantbanken'
    },
    aktiespararna: {
      title: 'Aktiespararna 50 år 1966 till 2016',
      meta: 'Aktiespararna · 2016',
      press: 'Jubileumsbok där Anders är en av två huvudförfattare. Om människorna, affärerna, fajterna och lärandet.',
      href: 'bocker.html#aktiespararna'
    },
    dosomething: {
      title: 'Do something before you die, en social entreprenörs långa resa',
      meta: 'Nike Publishing',
      press: 'En berörande personlig berättelse om att allt är möjligt tills motsatsen är bevisad. Säljs signerad direkt av författaren.',
      href: 'bocker.html#dosomething'
    }
  };

  var shelf = document.getElementById('shelf');
  var info = document.getElementById('shelf-info');
  if (shelf && info) {
    var books = Array.prototype.slice.call(shelf.querySelectorAll('.book'));
    var current = null;
    var closeTimer = null;

    function render(key) {
      var b = BOOKS[key];
      if (!b) return;
      info.innerHTML =
        '<div><p class="si-title">' + b.title + '</p>' +
        '<p class="si-meta">' + b.meta + '</p>' +
        '<p class="si-press">' + b.press + '</p></div>' +
        '<a class="si-link" href="' + b.href + '">Läs om boken</a>';
    }

    function open(btn) {
      clearTimeout(closeTimer);
      if (current === btn) return;
      books.forEach(function (x) { x.classList.toggle('open', x === btn); });
      current = btn;
      render(btn.getAttribute('data-book'));
    }

    var defaultBtn = shelf.querySelector('.book[data-book="kamprad"]') || books[0];
    function closeSoon() {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () { open(defaultBtn); }, 1200);
    }

    books.forEach(function (btn) {
      btn.addEventListener('mouseenter', function () { open(btn); });
      btn.addEventListener('focus', function () { open(btn); });
      btn.addEventListener('click', function () {
        if (current === btn) { window.location.href = BOOKS[btn.getAttribute('data-book')].href; }
        else { open(btn); }
      });
    });
    shelf.addEventListener('mouseleave', closeSoon);
    render(defaultBtn.getAttribute('data-book'));
    setTimeout(function () { if (!current) open(defaultBtn); }, 700);
  }
})();

// Hero book follows the pointer (desktop only, respects reduced motion)
(function () {
  var wrap = document.querySelector('.hero-book');
  var book = wrap && wrap.querySelector('.book3');
  if (!book) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(hover: none)').matches) return;
  var raf = null, tx = -22, ty = 2;
  function apply() {
    raf = null;
    book.style.transform = 'rotateY(' + tx.toFixed(2) + 'deg) rotateX(' + ty.toFixed(2) + 'deg)';
  }
  document.addEventListener('mousemove', function (e) {
    var r = wrap.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var dx = (e.clientX - cx) / (window.innerWidth / 2);
    var dy = (e.clientY - cy) / (window.innerHeight / 2);
    dx = Math.max(-1, Math.min(1, dx)); dy = Math.max(-1, Math.min(1, dy));
    tx = -22 + dx * 14;
    ty = 2 - dy * 6;
    wrap.classList.add('live');
    if (!raf) raf = requestAnimationFrame(apply);
  });
})();

// Skiss: sidor som inte är byggda visar en ruta
(function () {
  var dlg = document.getElementById('soon');
  if (!dlg || !dlg.showModal) return;
  var name = document.getElementById('soon-name');
  document.querySelectorAll('[data-soon]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      name.textContent = a.getAttribute('data-soon');
      dlg.showModal();
    });
  });
  document.getElementById('soon-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();

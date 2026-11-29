/* 건강노트 — vanilla JS (no dependencies)
   1) 모바일 메뉴  2) 홈 카테고리 필터  3) 자동 목차 + 스크롤 위치 표시
   4) 표 반응형 래퍼  5) 맨 위로 버튼 */
(function () {
  'use strict';

  var doc = document;

  /* ---------- 1. 모바일 메뉴 ---------- */
  function initNav() {
    var toggle = doc.querySelector('[data-nav-toggle]');
    var nav = doc.getElementById('site-nav');
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      nav.classList.toggle('is-open', open);
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) setOpen(false);
    });
  }

  /* ---------- 2. 홈 카테고리 필터 ---------- */
  function initFilter() {
    var buttons = doc.querySelectorAll('[data-filter]');
    var grid = doc.getElementById('post-grid');
    if (!buttons.length || !grid) return;

    var cards = grid.querySelectorAll('.card');
    var empty = doc.getElementById('post-empty');

    function apply(value) {
      var shown = 0;
      cards.forEach(function (card) {
        var match = value === 'all' || card.getAttribute('data-cat') === value;
        if (match) {
          card.removeAttribute('hidden');
          shown++;
        } else {
          card.setAttribute('hidden', '');
        }
      });
      if (empty) empty.hidden = shown !== 0;
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        apply(btn.getAttribute('data-filter'));
      });
    });
  }

  /* ---------- 3. 자동 목차 ---------- */
  function slugify(text, used) {
    var base = text
      .toLowerCase()
      .replace(/[\s\u00a0]+/g, '-')
      .replace(/[^\w\uac00-\ud7a3-]/g, '')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    if (!base) base = 'section';
    var id = base;
    var n = 2;
    while (used.indexOf(id) !== -1) {
      id = base + '-' + n;
      n++;
    }
    used.push(id);
    return id;
  }

  function initToc() {
    var content = doc.getElementById('post-content');
    var toc = doc.getElementById('post-toc');
    var list = doc.getElementById('post-toc-list');
    if (!content || !toc || !list) return;

    var headings = content.querySelectorAll('h2, h3');
    if (headings.length < 2) return;

    var used = [];
    var links = [];

    headings.forEach(function (h) {
      if (!h.id) h.id = slugify(h.textContent.trim(), used);
      else used.push(h.id);

      var li = doc.createElement('li');
      if (h.tagName === 'H3') li.className = 'toc__item--3';

      var a = doc.createElement('a');
      a.className = 'toc__link';
      a.href = '#' + h.id;
      a.textContent = h.textContent.trim();
      li.appendChild(a);
      list.appendChild(li);
      links.push({ link: a, heading: h });
    });

    toc.hidden = false;

    /* 모바일: 목차 접기/펼치기 */
    var title = toc.querySelector('.toc__title');
    if (title) {
      if (window.innerWidth < 1024) title.setAttribute('aria-expanded', 'false');
      var toggleToc = function () {
        if (window.innerWidth >= 1024) return;
        var open = toc.classList.toggle('is-open');
        title.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      title.addEventListener('click', toggleToc);
      title.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleToc();
        }
      });
    }

    if (!('IntersectionObserver' in window)) return;

    var activeLink = null;
    function setActive(entry) {
      if (activeLink) activeLink.classList.remove('is-active');
      activeLink = entry;
      if (activeLink) activeLink.classList.add('is-active');
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          for (var i = 0; i < links.length; i++) {
            if (links[i].heading === entry.target) {
              setActive(links[i].link);
              break;
            }
          }
        });
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 }
    );

    links.forEach(function (item) {
      observer.observe(item.heading);
    });
  }

  /* ---------- 4. 표 반응형 래퍼 ---------- */
  function initTables() {
    var content = doc.getElementById('post-content') || doc.querySelector('.prose');
    if (!content) return;
    content.querySelectorAll('table').forEach(function (table) {
      if (table.parentElement.classList.contains('table-wrap')) return;
      var wrap = doc.createElement('div');
      wrap.className = 'table-wrap';
      wrap.setAttribute('role', 'region');
      wrap.setAttribute('aria-label', '표 (가로로 스크롤할 수 있습니다)');
      wrap.setAttribute('tabindex', '0');
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
  }

  /* ---------- 5. 맨 위로 ---------- */
  function initToTop() {
    var btn = doc.querySelector('[data-to-top]');
    if (!btn) return;

    function update() {
      btn.hidden = window.scrollY < 500;
    }

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function boot() {
    initNav();
    initFilter();
    initToc();
    initTables();
    initToTop();
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

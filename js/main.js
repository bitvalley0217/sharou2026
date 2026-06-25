/* ============================================
   社労士就職フェア2026 - メインスクリプト
   ============================================ */

'use strict';

/* ============================================
   参加法人（HTMLに直接記載済み、JS処理なし）
   ============================================ */
function renderCompanyCards() {
  // 参加法人はindex.html内の #companies-list に直接記載済み
}

/* ============================================
   ドラッグスクロール（横スクロール対応）
   ============================================ */
function enableDragScroll(el) {
  let isDown = false;
  let startX;
  let scrollLeft;

  el.addEventListener('mousedown', (e) => {
    isDown = true;
    el.classList.add('active');
    startX = e.pageX - el.offsetLeft;
    scrollLeft = el.scrollLeft;
  });
  el.addEventListener('mouseleave', () => { isDown = false; el.classList.remove('active'); });
  el.addEventListener('mouseup', () => { isDown = false; el.classList.remove('active'); });
  el.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX) * 2;
    el.scrollLeft = scrollLeft - walk;
  });
}

/* ============================================
   スムーズスクロール（アンカーリンク）
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      const headerHeight = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--header-height'));
      const targetTop = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });

      // スマホナビが開いていたら閉じる
      const spNav = document.getElementById('sp-nav');
      if (spNav) spNav.classList.remove('open');
    });
  });
}

/* ============================================
   ハンバーガーメニュー
   ============================================ */
function initHamburger() {
  const btn = document.getElementById('hamburger-btn');
  const nav = document.getElementById('sp-nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen);
    // アイコンをアニメーション
    btn.querySelectorAll('span').forEach((span, i) => {
      if (isOpen) {
        if (i === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
        if (i === 1) span.style.opacity = '0';
        if (i === 2) span.style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        span.style.transform = '';
        span.style.opacity = '';
      }
    });
  });

  // 外側クリックで閉じる
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !nav.contains(e.target)) {
      nav.classList.remove('open');
      btn.querySelectorAll('span').forEach(span => {
        span.style.transform = '';
        span.style.opacity = '';
      });
    }
  });
}

/* ============================================
   ページトップボタン
   ============================================ */
function initPageTopBtn() {
  const btn = document.getElementById('btn-page-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================
   スクロールアニメーション（Intersection Observer）
   ============================================ */
function initScrollAnimation() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // 一度表示したら監視解除
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  // セクション内の要素を監視
  document.querySelectorAll(
    '.content-card, .entry-step, .timeline-item, .past-photo-item, .company-card, .about-content, .outline-table-wrapper, .video-wrapper, .access-content, .cta-box'
  ).forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

/* ============================================
   ヘッダースクロール効果
   ============================================ */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 20px rgba(232, 98, 26, 0.2)';
    } else {
      header.style.boxShadow = '0 2px 8px rgba(232, 98, 26, 0.12)';
    }
  });
}

/* ============================================
   カウントダウンタイマー（イベントまでの日数）
   ============================================ */
function initCountdown() {
  const eventDate = new Date('2026-10-10T11:00:00+09:00');

  function updateCountdown() {
    const now = new Date();
    const diff = eventDate - now;

    if (diff <= 0) return; // イベント終了

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    const el = document.getElementById('countdown-display');
    if (el) {
      el.textContent = `開催まであと ${days}日 ${hours}時間 ${minutes}分`;
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 60000);
}

/* ============================================
   FAQアコーディオン
   ============================================ */
function initFaq() {
  const faqList = document.getElementById('faq-list');
  if (!faqList) return;

  // faq-answer の中身を faq-answer-inner でラップ（アニメーション用）
  faqList.querySelectorAll('.faq-answer').forEach(answer => {
    const inner = document.createElement('div');
    inner.className = 'faq-answer-inner';
    // answer の子ノードをすべて inner へ移動
    while (answer.firstChild) {
      inner.appendChild(answer.firstChild);
    }
    answer.appendChild(inner);
  });

  // アコーディオン開閉処理
  faqList.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      // 他の開いているアイテムを閉じる
      faqList.querySelectorAll('.faq-item.open').forEach(openItem => {
        if (openItem !== item) {
          closeFaq(openItem);
        }
      });

      // 自身をトグル
      if (isOpen) {
        closeFaq(item);
      } else {
        openFaq(item);
      }
    });
  });

  function openFaq(item) {
    const answer = item.querySelector('.faq-answer');
    const btn    = item.querySelector('.faq-question');
    item.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    answer.removeAttribute('hidden');
    // grid-template-rows アニメーション（CSSで制御）
  }

  function closeFaq(item) {
    const answer = item.querySelector('.faq-answer');
    const btn    = item.querySelector('.faq-question');
    item.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');

    // アニメーション終了後に hidden を付与
    const onTransitionEnd = () => {
      if (!item.classList.contains('open')) {
        answer.setAttribute('hidden', '');
      }
      answer.removeEventListener('transitionend', onTransitionEnd);
    };
    answer.addEventListener('transitionend', onTransitionEnd);
  }
}

/* ============================================
   DOMContentLoaded - 初期化
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderCompanyCards();
  initSmoothScroll();
  initHamburger();
  initPageTopBtn();
  initHeaderScroll();
  initCountdown();
  initFaq();

  // スクロールアニメーション（少し遅延させてDOMが整ってから）
  setTimeout(initScrollAnimation, 100);
});

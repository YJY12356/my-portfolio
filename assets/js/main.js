/* ============================================================
   杨锦悦 · 个人作品集 —— 交互脚本
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 作品详情数据 ---------- */
  var WORK_DATA = {
    douyin: {
      cat: '新媒体运营',
      title: '抖音账号运营 · 爆款内容创作',
      media: {
        type: 'grid',
        images: [
          'assets/img/works/douyin-243k.jpg',
          'assets/img/works/douyin-126k.jpg',
          'assets/img/works/douyin-30d.jpg'
        ]
      },
      metrics: [
        { v: '24.3万', l: '单条最高播放' },
        { v: '12.6万', l: '爆款作品播放' },
        { v: '25.2万', l: '近30日播放' }
      ],
      desc: '独立负责抖音账号的内容策划、拍摄、剪辑与发布运营，围绕选题洞察与数据复盘持续产出内容，多次打造十万级播放作品。',
      points: [
        '单条作品播放量 24.3 万，收藏 1020，评论 269（#文笔 / #书单 类内容）',
        '单条作品播放量 12.6 万，收藏 1345，完播率 4.07%',
        '近 30 日播放量 25.2 万，投稿 9 条，粉丝 2863',
        '互动指数环比 +13.22%，数据表现超过同类作者 52.06%'
      ]
    },
    kesuting: {
      cat: '视频广告',
      title: '学院奖广告片《咳速停》',
      media: { type: 'video', src: 'assets/video/ad-kesuting.mp4', poster: 'assets/img/works/logo-wheat.jpg' },
      metrics: [
        { v: '学院奖', l: '参赛作品' },
        { v: '全流程', l: '脚本·拍摄·剪辑' },
        { v: '广告', l: '创意短片' }
      ],
      desc: '中国大学生广告艺术节学院奖参赛作品，围绕产品核心卖点完成创意脚本、拍摄执行与后期剪辑，用年轻化的表达传递产品信息。',
      points: [
        '独立完成创意脚本与分镜设计',
        '负责现场拍摄与演员调度',
        '使用 Premiere Pro 完成剪辑、调色与音效处理'
      ]
    },
    shuixian: {
      cat: '视频广告',
      title: '学院奖广告片《水仙风油精》',
      media: { type: 'video', src: 'assets/video/ad-shuixian.mp4', poster: 'assets/img/works/logo-wheat.jpg' },
      metrics: [
        { v: '学院奖', l: '参赛作品' },
        { v: '生活化', l: '场景叙事' },
        { v: '轻松', l: '明快风格' }
      ],
      desc: '学院奖参赛作品，通过贴近日常的生活场景传递清凉提神的品牌心智，节奏轻快、风格轻松明快。',
      points: [
        '从生活细节切入，建立情感共鸣',
        '完成脚本、拍摄与后期全流程',
        '突出产品清凉、提神的核心利益点'
      ]
    },
    yingsheng: {
      cat: '纪录片',
      title: '纪录片《营生》',
      media: { type: 'none' },
      metrics: [
        { v: '独立', l: '纪录成片' },
        { v: '全流程', l: '选题·拍摄·剪辑' },
        { v: '纪实', l: '真实记录' }
      ],
      desc: '独立纪录片《营生》，聚焦普通人的营生百态，以真实、克制的镜头语言记录生活本来的样子，完成从选题、调研、拍摄到剪辑的全流程创作。',
      points: [
        '独立完成选题策划与人物采访',
        '纪实跟拍，注重真实感与细节捕捉',
        '后期剪辑把控叙事节奏与情感表达'
      ],
      link: { href: '../01_视频作品/视频_01_纪录片_营生.mp4', text: '播放源文件（约 520MB，建议下载后观看）' }
    },
    wheat: {
      cat: '平面设计',
      title: '精酿啤酒「WHEAT」品牌 LOGO 设计',
      media: { type: 'image', src: 'assets/img/works/logo-wheat.jpg' },
      metrics: [
        { v: '品牌', l: '视觉方案' },
        { v: 'PS', l: '全流程设计' },
        { v: '精酿', l: '匠心酿造' }
      ],
      desc: '为精酿啤酒品牌「WHEAT」设计品牌 LOGO 与视觉方案。以小麦（WHEAT）为核心元素，融合果冻质感与啤酒色渐变，传递“只选用小麦和酵母、无化学添加”的匠心酿造理念。',
      points: [
        'LOGO 主图形：小麦、啤酒花与酒杯的组合设计',
        '字体与描边、浮雕、投影等图层样式精细打磨',
        '强调与工业啤酒的区隔，凸显优质精酿的品牌调性'
      ]
    },
    more: {
      cat: '设计 · 调研',
      title: '更多作品：杂志排版 · 立体书 · 调研报告',
      media: {
        type: 'grid',
        images: [
          'assets/img/works/magazine-01.jpg',
          'assets/img/works/magazine-02.jpg',
          'assets/img/works/popup-cover.jpg',
          'assets/img/works/popup-inside.jpg'
        ]
      },
      metrics: [
        { v: 'InDesign', l: '杂志排版' },
        { v: 'PS', l: '立体书设计' },
        { v: '59%', l: '调研佩戴率' }
      ],
      desc: '更多创作积累：《我们这十年》《西藏》杂志排版设计、PS 立体书设计，以及智能手表消费调研报告（问卷设计 + 数据分析）。',
      points: [
        '杂志《西藏》《我们这十年》—— InDesign 版式设计',
        'PS 立体书 —— 封面与内页的立体结构设计',
        '智能手表调研 —— 覆盖大学生群体，59% 佩戴率，91% 青睐 Apple / 华为 / 小米等头部品牌'
      ]
    }
  };

  /* ---------- 工具函数 ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- 导航：滚动样式 + 移动菜单 ---------- */
  var nav = $('#nav');
  var navLinks = $('#navLinks');
  var navToggle = $('#navToggle');

  function onScroll() {
    nav.classList.toggle('is-scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  navToggle.addEventListener('click', function () {
    var open = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  $$('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* 滚动高亮当前章节 */
  var sections = ['home', 'works', 'data', 'photo', 'about', 'contact'].map(function (id) {
    return document.getElementById(id);
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        $$('.nav-link').forEach(function (l) {
          l.classList.toggle('is-active', l.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(function (s) { if (s) spy.observe(s); });

  /* ---------- 作品筛选 ---------- */
  var filterBar = $('#workFilter');
  var workCards = $$('.work-card');
  filterBar.addEventListener('click', function (e) {
    var chip = e.target.closest('.chip');
    if (!chip) return;
    $$('.chip', filterBar).forEach(function (c) { c.classList.remove('is-active'); });
    chip.classList.add('is-active');
    var f = chip.dataset.filter;
    workCards.forEach(function (card) {
      var show = f === 'all' || card.dataset.cat.split(' ').indexOf(f) !== -1;
      card.classList.toggle('is-hidden', !show);
    });
  });

  /* ---------- 作品详情弹窗 ---------- */
  var modal = $('#workModal');
  var modalMedia = $('#modalMedia');
  var modalBody = $('#modalBody');

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  function renderMedia(media) {
    if (!media || media.type === 'none') return '';
    if (media.type === 'image') {
      return '<img src="' + esc(media.src) + '" alt="' + esc(media.alt || '') + '">';
    }
    if (media.type === 'video') {
      return '<video controls autoplay playsinline preload="metadata" src="' + esc(media.src) + '"></video>';
    }
    if (media.type === 'grid') {
      var imgs = media.images.map(function (s, i) {
        return '<img src="' + esc(s) + '" alt="作品图片 ' + (i + 1) + '" loading="lazy">';
      }).join('');
      return '<div class="media-grid">' + imgs + '</div>';
    }
    return '';
  }

  function openWork(id) {
    var d = WORK_DATA[id];
    if (!d) return;
    modalMedia.innerHTML = renderMedia(d.media);
    var metrics = (d.metrics || []).map(function (m) {
      return '<div class="modal-metric"><strong>' + esc(m.v) + '</strong><span>' + esc(m.l) + '</span></div>';
    }).join('');
    var points = (d.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
    var link = d.link
      ? '<a class="modal-link" href="' + esc(d.link.href) + '" target="_blank" rel="noopener">' + esc(d.link.text) + ' ↗</a>'
      : '';
    modalBody.innerHTML =
      '<span class="modal-cat">' + esc(d.cat) + '</span>' +
      '<h3>' + esc(d.title) + '</h3>' +
      (metrics ? '<div class="modal-metrics">' + metrics + '</div>' : '') +
      '<p>' + esc(d.desc) + '</p>' +
      (points ? '<ul class="modal-list">' + points + '</ul>' : '') +
      link;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeWork() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    var v = $('video', modalMedia);
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-open-work]');
    if (opener) { openWork(opener.getAttribute('data-open-work')); return; }
    var cover = e.target.closest('.video-cover');
    if (cover) {
      var card = cover.closest('.work-card');
      if (card && card.dataset.work) openWork(card.dataset.work);
      return;
    }
    if (e.target.closest('[data-close-modal]')) closeWork();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeWork(); closeLightbox(); }
  });

  /* ---------- 图片灯箱（摄影 + 证书） ---------- */
  var lightbox = $('#lightbox');
  var lbImg = $('#lbImg');
  var lbCaption = $('#lbCaption');
  var lbItems = [];
  var lbIndex = 0;

  var photoItems = $$('.photo-item img').map(function (img) {
    return { src: img.src, title: '' };
  });
  var certItems = $$('.cert-item').map(function (item) {
    return { src: item.dataset.cert, title: item.dataset.certTitle || '' };
  });

  function openLightbox(list, index) {
    lbItems = list;
    lbIndex = index;
    showLightbox();
  }
  function showLightbox() {
    var it = lbItems[lbIndex];
    if (!it) return;
    lbImg.src = it.src;
    lbCaption.textContent = it.title || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lbImg.src = '';
  }
  function stepLightbox(dir) {
    if (!lbItems.length) return;
    lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
    showLightbox();
  }

  document.addEventListener('click', function (e) {
    var pi = e.target.closest('.photo-item');
    if (pi) {
      var idx = $$('.photo-item').indexOf(pi);
      openLightbox(photoItems, idx);
      return;
    }
    var ci = e.target.closest('.cert-item, .data-shot');
    if (ci) {
      var cidx = certNodes.indexOf(ci);
      openLightbox(certItems, cidx);
      return;
    }
    if (e.target.id === 'lbClose') closeLightbox();
    if (e.target.id === 'lbPrev') stepLightbox(-1);
    if (e.target.id === 'lbNext') stepLightbox(1);
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  /* ---------- 入场动画 ---------- */
  var revealEls = $$('.section-head, .work-card, .photo-item, .cert-item, .data-shot, .data-metric, .about-bio, .about-block, .contact-card');
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { revealObs.observe(el); });

  /* ---------- 数字滚动 ---------- */
  var stats = $$('.stat-num');
  function animateNum(el) {
    var target = parseFloat(el.dataset.count);
    var decimals = parseInt(el.dataset.decimals || '0', 10);
    var suffix = el.dataset.suffix || '';
    var dur = 1400;
    var start = null;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val).toString()) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  var statObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateNum(entry.target);
        statObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  stats.forEach(function (el) { statObs.observe(el); });

})();



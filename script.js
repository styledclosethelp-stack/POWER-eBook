(() => {
  'use strict';

  const root = document.getElementById('pw');

  // --------------------------------------------------------------------------
  // 1. Dark / Light Theme Toggle (persisted in localStorage)
  // --------------------------------------------------------------------------
  const themeBtn = document.getElementById('pwTheme');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(isLight) {
    root.classList.toggle('light', isLight);
    if (themeBtn) {
      const icon = themeBtn.querySelector('.theme-icon');
      const label = themeBtn.querySelector('.theme-label');
      if (icon) icon.textContent = isLight ? '🌙' : '☀️';
      if (label) label.textContent = isLight ? 'Dark' : 'Light';
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', isLight ? '#fbf4e7' : '#240508');
    }
  }

  try {
    const saved = localStorage.getItem('pwTheme');
    if (saved === 'light') applyTheme(true);
  } catch (_) {}

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const nextLight = !root.classList.contains('light');
      applyTheme(nextLight);
      try {
        localStorage.setItem('pwTheme', nextLight ? 'light' : 'dark');
      } catch (_) {}
    });
  }

  // --------------------------------------------------------------------------
  // 2. Interactive 30-Second Self-Check Quiz
  // --------------------------------------------------------------------------
  const QUESTIONS = [
    [
      'झगड़े के वक्त आपके हाथ-पैर कांपते हैं या दिमाग blank हो जाता है?',
      'भाग 01 - दबाव में खुद पर काबू',
    ],
    [
      'सही जवाब अक्सर बहस खत्म होने के बाद याद आता है?',
      'भाग 01 - उसी वक्त सही जवाब',
    ],
    [
      'किसी को "ना" कहने में guilt महसूस होता है?',
      'भाग 02 - बिना guilt के "ना" कहना',
    ],
    [
      'कोई अपनी गलती का दोष आप पर डाल दे तो आप चुप रह जाते हैं?',
      'भाग 03 - Mind Games पहचानना',
    ],
    [
      'अपना ही पैसा वापस मांगने में डर या शर्म लगती है?',
      'भाग 06 - पैसा और अधिकार बचाना',
    ],
  ];

  let qi = 0;
  let yesList = [];

  const qBox = document.getElementById('pwQuiz');
  const qRes = document.getElementById('qRes');
  const qText = document.getElementById('qText');
  const qNum = document.getElementById('qNum');
  const qBar = document.getElementById('qBar');
  const qScore = document.getElementById('qScore');
  const qLabel = document.getElementById('qLabel');
  const qNeed = document.getElementById('qNeed');
  const qAgain = document.getElementById('qAgain');

  function showQuestion(shouldFocus) {
    if (!qText || !qNum || !qBar) return;
    qText.textContent = QUESTIONS[qi][0];
    qNum.textContent = `सवाल ${qi + 1} / ${QUESTIONS.length}`;
    qBar.style.width = `${(qi / QUESTIONS.length) * 100}%`;
    if (shouldFocus) {
      try {
        qText.focus({ preventScroll: true });
      } catch (_) {}
    }
  }

  function showResult() {
    if (!qBox || !qRes) return;
    const score = (QUESTIONS.length - yesList.length) * 20;
    qScore.textContent = String(score);

    if (score <= 40) {
      qLabel.textContent = '⚠️ लोग आपकी अच्छाई का आसानी से फायदा उठा सकते हैं';
    } else if (score <= 80) {
      qLabel.textContent = '😐 कुछ situations में आप अभी भी झुक जाते हैं';
    } else {
      qLabel.textContent = '💪 आप मजबूत हैं — POWER इस तैयारी को और पक्का करेगी';
    }

    if (yesList.length > 0) {
      const items = yesList
        .map((idx) => `<li>✓ ${QUESTIONS[idx][1]}</li>`)
        .join('');
      qNeed.innerHTML = `<b>📌 आपके लिए सबसे ज़रूरी:</b><ul>${items}</ul>`;
    } else {
      qNeed.innerHTML =
        '<b>📌 आपके लिए:</b> भाग 05 और 07 — ताकतवर लोगों का सामना और अपनी असली ताकत बनाना';
    }

    qBox.hidden = true;
    qRes.hidden = false;
    try {
      qRes.focus({ preventScroll: true });
    } catch (_) {}

    if (typeof window.fbq === 'function') {
      try {
        window.fbq('trackCustom', 'QuizComplete', { score });
      } catch (_) {}
    }
  }

  if (qBox) {
    qBox.querySelectorAll('.qbtn button').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.getAttribute('data-a') === '1') {
          yesList.push(qi);
        }
        qi += 1;
        if (qi < QUESTIONS.length) {
          showQuestion(true);
        } else {
          if (qBar) qBar.style.width = '100%';
          setTimeout(showResult, 160);
        }
      });
    });
  }

  if (qAgain) {
    qAgain.addEventListener('click', () => {
      qi = 0;
      yesList = [];
      qRes.hidden = true;
      qBox.hidden = false;
      showQuestion(true);
    });
  }

  showQuestion(false);

  // --------------------------------------------------------------------------
  // 3. Modals: Free Sample & Index + Trust Policies
  // --------------------------------------------------------------------------
  const sampleModal = document.getElementById('sampleModal');
  const policyModal = document.getElementById('policyModal');
  const policyTitle = document.getElementById('policyModalTitle');
  const policyBody = document.getElementById('policyModalBody');

  const POLICY_CONTENT = {
    privacy: {
      title: '🔒 Privacy Policy',
      html: `
        <p><strong>Style Media</strong> आपकी गोपनीयता (Privacy) का सम्मान करता है।</p>
        <p>जब आप EarlyCaves checkout के माध्यम से POWER eBook खरीदते हैं, तो आपका नाम, Email और Phone नंबर केवल आपको डिजिटल PDF का access भेजने और ग्राहक सहायता देने के लिए उपयोग किया जाता है।</p>
        <p>हम आपका व्यक्तिगत डेटा किसी तीसरे पक्ष को बेचते या किराए पर नहीं देते। किसी भी प्रश्न के लिए संपर्क करें: <a href="mailto:styledcloset.help@gmail.com">styledcloset.help@gmail.com</a></p>
      `,
    },
    terms: {
      title: '📜 Terms & Conditions',
      html: `
        <p>POWER eBook और साथ में दिए गए 6 Practical Tools केवल व्यक्तिगत उपयोग और सामान्य मार्गदर्शन के लिए हैं।</p>
        <p><strong>कॉपीराइट सूचना:</strong> इस eBook या इसके किसी भी PDF हिस्से की अनधिकृत कॉपी, शेयरिंग, पुनर्वितरण या पुनर्विक्रय करना सख्त वर्जित है।</p>
        <p>कानूनी, चिकित्सा या किसी भी गंभीर आपात स्थिति में हमेशा योग्य विशेषज्ञ या आधिकारिक हेल्पलाइन (जैसे 112) की सहायता लें।</p>
      `,
    },
    refund: {
      title: '📩 Digital Delivery & Refund Policy',
      html: `
        <p><strong>Instant Delivery:</strong> Payment (₹495 one-time) पूरा होते ही EarlyCaves द्वारा तुरंत स्क्रीन पर और आपके दिए गए Email पते पर PDF डाउनलोड एक्सेस भेजा जाता है।</p>
        <p><strong>Refund Policy:</strong> चूँकि यह एक तुरंत डाउनलोड होने वाला डिजिटल उत्पाद (Digital eBook + 6 PDF Tools) है, इसलिए Payment पूरा होने और Access मिलने के बाद Refund लागू नहीं होगा।</p>
        <p>यदि Payment के बाद Email या Download लिंक प्राप्त करने में कोई तकनीकी समस्या आती है, तो कृपया हमें <a href="mailto:styledcloset.help@gmail.com">styledcloset.help@gmail.com</a> पर Payment विवरण के साथ Email करें — हमारी टीम आपकी सहायता करेगी।</p>
      `,
    },
  };

  function openModal(modal) {
    if (!modal) return;
    modal.hidden = false;
    const body = modal.querySelector('.modal-body');
    if (body) body.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    [sampleModal, policyModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-sample]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(sampleModal));
  });

  document.querySelectorAll('[data-policy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-policy');
      const data = POLICY_CONTENT[key];
      if (!data || !policyTitle || !policyBody) return;
      policyTitle.textContent = data.title;
      policyBody.innerHTML = data.html;
      openModal(policyModal);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // --------------------------------------------------------------------------
  // 4. Smart Sticky Bottom Bar (hides near Hero, other CTAs, and Footer)
  // --------------------------------------------------------------------------
  const stickyBar = document.getElementById('pwSticky');
  const hero = document.querySelector('.hero');
  const footer = document.querySelector('.footer');
  const inPageCtas = Array.from(document.querySelectorAll('main .cta.js-buy'));

  function updateStickyBar() {
    if (!stickyBar || !hero) return;
    const heroPassed = hero.getBoundingClientRect().bottom < 0;
    const anyCtaVisible = inPageCtas.some((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight - 60 && rect.bottom > 0;
    });
    const footerVisible = footer
      ? footer.getBoundingClientRect().top < window.innerHeight - 30
      : false;

    stickyBar.classList.toggle('show', heroPassed && !anyCtaVisible && !footerVisible);
  }

  window.addEventListener('scroll', updateStickyBar, { passive: true });
  window.addEventListener('resize', updateStickyBar, { passive: true });
  updateStickyBar();

  // --------------------------------------------------------------------------
  // 5. Copy Support Email with Toast Feedback
  // --------------------------------------------------------------------------
  const toast = document.getElementById('toast');
  let toastTimer = null;

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email') || 'styledcloset.help@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const tmp = document.createElement('input');
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      if (toast) {
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toast.hidden = true;
        }, 2600);
      }
    });
  });

  // --------------------------------------------------------------------------
  // 6. Prevent Single-Word Orphans in Hindi Copy
  // --------------------------------------------------------------------------
  document
    .querySelectorAll('.pw p, .pw li, .pw summary, .pw h3')
    .forEach((el) => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      let node;
      let lastNode = null;
      while ((node = walker.nextNode())) {
        if (/\S\s+\S/.test(node.nodeValue)) {
          lastNode = node;
        }
      }
      if (lastNode) {
        lastNode.nodeValue = lastNode.nodeValue.replace(
          /\s+(\S+\s*)$/,
          '\u00A0$1'
        );
      }
    });
  // --------------------------------------------------------------------------
  // 7. Meta Pixel Conversion Events (ViewContent & InitiateCheckout)
  // --------------------------------------------------------------------------
  const offerSection = document.getElementById('offer');
  let viewContentSent = false;

  function checkOfferView() {
    if (viewContentSent || !offerSection) return;
    const rect = offerSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.75) {
      viewContentSent = true;
      if (typeof window.fbq === 'function') {
        try {
          window.fbq('track', 'ViewContent', {
            content_name: 'POWER eBook',
            content_ids: ['6b2157bce74295ace8dab015'],
            content_type: 'product',
            value: 495,
            currency: 'INR',
          });
        } catch (_) {}
      }
    }
  }

  window.addEventListener('scroll', checkOfferView, { passive: true });
  checkOfferView();

  document.querySelectorAll('.js-buy').forEach((link) => {
    link.addEventListener('click', () => {
      if (typeof window.fbq === 'function') {
        try {
          window.fbq('track', 'InitiateCheckout', {
            content_name: 'POWER eBook',
            content_ids: ['6b2157bce74295ace8dab015'],
            content_type: 'product',
            value: 495,
            currency: 'INR',
          });
        } catch (_) {}
      }
    });
  });
})();

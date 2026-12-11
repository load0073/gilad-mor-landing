/* Gilad Mor – bilingual landing page (Hebrew default, English alternative).
 * Hebrew text lives in the HTML (works without JavaScript); English text lives here.
 * No trackers, no cookies: the language choice is kept in localStorage only. */
(function () {
  'use strict';

  var STORAGE_KEY = 'gm-lang';
  var CANONICAL = 'https://load0073.github.io/gilad-mor-landing/';

  var EN = {
    skip: 'Skip to main content',
    brand: 'Gilad Mor',
    navLabel: 'Main navigation',
    navAbout: 'About',
    navSkills: 'Expertise',
    navExperience: 'Experience',
    navCerts: 'Certifications',
    navContact: 'Contact',

    heroEyebrow: 'Israel · 15+ years of experience',
    heroName: 'Gilad Mor',
    heroTitle: 'Pre-Sales Engineer & Cyber Security Architect',
    heroLead: 'Turning complex cyber security and cloud architectures into clear, measurable business value, from the first POC to full deployment.',
    ctaEmail: 'Email me',
    ctaLinkedIn: 'LinkedIn profile',
    newTab: '(opens in a new tab)',
    newTab2: '(opens in a new tab)',
    statsLabel: 'Key figures',
    stat1: 'years in cyber security & cloud',
    stat2: 'devices secured',
    stat3: 'vulnerability reduction',

    aboutTitle: 'About',
    aboutText: 'Results-driven Pre-Sales Engineer & Cyber Security Architect with over 15 years of experience designing, presenting and deploying enterprise-grade cyber security and cloud solutions. Trusted advisor to C-level executives, leading high-impact POCs and complex B2B technical sales cycles. Expert in modern SecOps (XDR/EDR, Threat Hunting, Incident Response) with deep hands-on public cloud security experience (Azure & AWS).',

    skillsTitle: 'Core competencies',
    card1Title: 'Technical Sales & Pre-Sales',
    card1List: [
      'Technical Discovery',
      'Solution Architecture (HLD/LLD)',
      'POC Architecture & Execution',
      'RFP/RFI Response',
      'C-level Executive Presentations',
      'Business-Driven Security'
    ],
    card2Title: 'SecOps & Endpoint Security',
    card2List: [
      'XDR/EDR (CrowdStrike, Managed XDR)',
      'SIEM/SOC Integration',
      'Automated Incident Response',
      'Threat Hunting',
      'Playbook Creation'
    ],
    card3Title: 'Cloud & Network Security',
    card3List: [
      'AWS',
      'Azure',
      'CSPM',
      'Identity (Okta, Entra ID, PIM)',
      'NGFW (Check Point, Fortinet)',
      'F5 BIG-IP'
    ],

    expTitle: 'Experience',
    job1Role: 'Information Security Manager',
    job1Date: 'Sep 2025 – Present',
    job1Points: [
      'Leads enterprise cyber security and infrastructure projects end-to-end.',
      'Senior technical advisor to executives and enterprise clients, including risk assessments.',
      'Directs Incident Response operations.',
      'Manages and mentors a technical team.'
    ],
    job2Role: 'Cyber Security Engineer',
    job2Points: [
      'CrowdStrike EDR deployment across all enterprise endpoints.',
      'Internal Threat Hunting and critical incident response.',
      'Hybrid identity hardening with Azure, Entra ID, PIM and M365 E5 Security (Defender for Endpoint, Conditional Access).',
      'Enterprise hardening policies, playbooks and LLDs.',
      'F5 BIG-IP (LTM, APM, ASM) with custom iRules.'
    ],
    job3Role: 'Senior Systems & Cyber Security Engineer',
    job3Points: [
      'Led Managed XDR deployment and tuning.',
      'Implemented security protocols across 5,000+ devices, reducing vulnerabilities by 90%.',
      'Integration with a central SIEM/SOC.',
      'Automated attack simulation (Pentera) and Check Point firewall upgrades.'
    ],
    job4Role: 'Systems & Cloud Pre-Sales Engineer',
    job4Points: [
      'Led the Cloud Pre-Sales domain.',
      'C-level technical liaison presenting multi-cloud and security architectures, consistently meeting sales targets.',
      'Scoped and ran POCs.',
      'Deployed XDR and Okta IAM/IdP across AWS & Azure.'
    ],
    job5Role: 'Cloud Architect & Pre-Sales Specialist',
    job5Points: [
      'Compliant network & security architectures on Azure (IaaS/PaaS/SaaS).',
      'On-site demos and technical deep-dives.',
      'Positioned NGFW and security suites under regulatory constraints.',
      'Cloud migrations and DR planning.'
    ],
    job6Role: 'Senior Systems & Infrastructure Engineer',
    job6Points: [
      'HLD/LLD for complex rollouts, POCs and FortiGate NGFW.'
    ],
    job7Role: 'Senior Systems & Infrastructure Engineer',
    job7Points: [
      'Classified system integrations and HLD/LLD blueprints under strict security controls.'
    ],
    job8Role: 'Technical & Pre-Sales Specialist',
    job8Points: [
      'Integration and on-site pre-sales for data communications and enterprise security (Cisco, Check Point, Fortinet).'
    ],

    certsTitle: 'Certifications & education',
    certsSub: 'Professional certifications',
    certCiso: 'CISO (Information Security Manager)',
    eduSub: 'Education',
    eduDegree: 'B.A. Marketing and Communication',
    eduSchool: 'The Open University of Israel',

    langTitle: 'Languages',
    langHe: 'Hebrew',
    langHeLevel: 'Native',
    langEn: 'English',
    langEnLevel: 'Professional (technical & business)',

    contactTitle: "Let's talk",
    contactLead: "Looking for a technical partner for a security project, a POC or a cloud architecture? I'd be glad to hear from you.",
    contactEmail: 'Email',
    contactLocation: 'Location',
    contactCountry: 'Israel',

    footerName: 'Gilad Mor',
    footerRights: 'All rights reserved.',
    footerNote: 'Static site – no cookies, no tracking.'
  };

  var META = {
    he: {
      title: 'גלעד מור | מהנדס פרה-סייל וארכיטקט אבטחת סייבר',
      toggleLabel: 'EN – Switch to English',
      toggleTitle: 'Switch to English',
      toggleText: 'EN',
      toggleLang: 'en'
    },
    en: {
      title: 'Gilad Mor | Pre-Sales Engineer & Cyber Security Architect',
      toggleLabel: 'עב – החלפה לעברית',
      toggleTitle: 'החלפה לעברית',
      toggleText: 'עב',
      toggleLang: 'he'
    }
  };

  var root = document.documentElement;
  var textEls = document.querySelectorAll('[data-i18n]');
  var listEls = document.querySelectorAll('[data-i18n-html]');
  var ariaEls = document.querySelectorAll('[data-i18n-aria]');
  var toggle = document.getElementById('lang-toggle');
  var toggleLabel = toggle ? toggle.querySelector('.lang-toggle-label') : null;

  // Snapshot the Hebrew (default) content from the HTML so it is defined in one place only.
  var HE = {};
  Array.prototype.forEach.call(textEls, function (el) {
    HE[el.getAttribute('data-i18n')] = el.textContent;
  });
  Array.prototype.forEach.call(listEls, function (el) {
    HE[el.getAttribute('data-i18n-html')] = Array.prototype.map.call(
      el.querySelectorAll('li'),
      function (li) { return li.textContent; }
    );
  });
  Array.prototype.forEach.call(ariaEls, function (el) {
    HE[el.getAttribute('data-i18n-aria')] = el.getAttribute('aria-label');
  });

  var DICT = { he: HE, en: EN };

  function readSaved() {
    try {
      var q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'he' || q === 'en') return q;
      var v = window.localStorage.getItem(STORAGE_KEY);
      return v === 'en' || v === 'he' ? v : null;
    } catch (e) {
      return null;
    }
  }

  function save(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* Storage unavailable (private mode / blocked) – the choice just isn't remembered. */
    }
  }

  function fillList(el, items) {
    while (el.firstChild) el.removeChild(el.firstChild);
    items.forEach(function (text) {
      var li = document.createElement('li');
      li.textContent = text;
      el.appendChild(li);
    });
  }

  function apply(lang) {
    var dict = DICT[lang] || HE;

    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'he' ? 'rtl' : 'ltr');
    document.title = META[lang].title;
    var canonical = document.getElementById('canonical');
    if (canonical) canonical.href = CANONICAL + (lang === 'en' ? '?lang=en' : '');

    Array.prototype.forEach.call(textEls, function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (typeof v === 'string') el.textContent = v;
    });
    Array.prototype.forEach.call(listEls, function (el) {
      var v = dict[el.getAttribute('data-i18n-html')];
      if (v && v.length) fillList(el, v);
    });
    Array.prototype.forEach.call(ariaEls, function (el) {
      var v = dict[el.getAttribute('data-i18n-aria')];
      if (typeof v === 'string') el.setAttribute('aria-label', v);
    });

    if (toggle) {
      toggle.setAttribute('aria-label', META[lang].toggleLabel);
      toggle.setAttribute('title', META[lang].toggleTitle);
      if (toggleLabel) {
        toggleLabel.textContent = META[lang].toggleText;
        toggleLabel.setAttribute('lang', META[lang].toggleLang);
      }
    }
  }

  var current = readSaved() || 'he';
  apply(current);

  if (toggle) {
    toggle.addEventListener('click', function () {
      current = current === 'he' ? 'en' : 'he';
      apply(current);
      save(current);
    });
  }

  // Email address is assembled here so it is not sitting in the HTML for scrapers.
  var MAIL = ['load007', 'gmail.com'].join('@');
  Array.prototype.forEach.call(document.querySelectorAll('.js-mail'), function (el) {
    el.href = 'mailto:' + MAIL;
  });
  Array.prototype.forEach.call(document.querySelectorAll('.js-mail-text'), function (el) {
    el.textContent = MAIL;
  });

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();

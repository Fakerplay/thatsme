// Send only fixed event names and project slugs to GA4.
(function () {
  var events = {
    'Email click': 'email_click',
    'Start project click': 'contact_click',
    'Services click': 'services_click',
    'Blog index click': 'notes_click',
    'Resume click': 'resume_click',
    'Case study click': 'case_study_click',
    'Resume print': 'resume_print',
    'Enquiry accepted': 'generate_lead'
  };
  function send(name, data) {
    try {
      if (events[name] && window.gtag) {
        var params = data.project ? {project_slug: data.project} : {};
        window.gtag('event', events[name], params);
      }
    } catch (e) {}
    try { if (window.va) window.va('event', { name: name, data: data || {} }); } catch (e) {}
  }
  function page() { return location.pathname; }
  document.addEventListener('portfolio:lead', function () {
    send('Enquiry accepted', {from: page()});
  });
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a, button');
    if (!el) return;
    if (el.id === 'resume-print') return send('Resume print', {from: page()});
    if (!el.hasAttribute('href')) {
      if (el.id === 'search-toggle' || el.id === 'mobile-search') send('Ask chat opened', {from: page()});
      return;
    }
    var href = el.getAttribute('href');
    var text = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    if (href.indexOf('mailto:') === 0) return send('Email click', { from: page() });
    var destination;
    try { destination = new URL(href, document.baseURI); } catch (e) { destination = null; }
    if (destination && destination.origin === location.origin && /^\/contact\/?$/.test(destination.pathname)) return send('Start project click', { from: page(), label: text });
    if (destination && destination.origin === location.origin && /^\/services\/?$/.test(destination.pathname)) return send('Services click', { from: page(), label: text });
    if (destination && destination.origin === location.origin && /^\/blog\/?$/.test(destination.pathname)) return send('Blog index click', { from: page(), label: text });
    if (/resume/i.test(href)) return send('Resume click', { from: page() });
    if (/behance\.net/.test(href)) return send('Behance click', { from: page() });
    if (/linkedin\.com/.test(href)) return send('LinkedIn click', { from: page() });
    if (/(^|\/)project\/[\w-]+\/?$/.test(href)) {
      var slug = href.replace(/\/$/, '').split('/').pop();
      return send('Case study click', { project: slug, from: page() });
    }
    if (destination && /^https?:$/.test(destination.protocol) && destination.hostname !== location.hostname) {
      return send('Outbound click', { host: destination.hostname, from: page() });
    }
  }, { capture: true, passive: true });
})();

// Outreach open tracking: pings a private ntfy topic when a link carries ?r=<tag>. No visual changes.
// Only fires after a real human interaction (scroll, pointer, touch, key), so link-preview scanners are ignored.
(function () {
  try {
    var r = new URLSearchParams(location.search).get('r');
    if (!r || !/^[\w-]{2,40}$/.test(r) || navigator.webdriver) return;
    var ua = /iPhone|Android|iPad/.test(navigator.userAgent) ? 'mobile' : 'desktop';
    var t0 = Date.now(), human = false, sent30 = false, sent75 = false;
    function ping(what) {
      try { fetch('https://ntfy.sh/pf-70dbb34ee115', { method: 'POST', body: what + ' ' + r + ' ' + location.pathname + ' (' + ua + ')', keepalive: true }); } catch (e) {}
    }
    function onHuman(e) {
      if (e && e.isTrusted === false) return;
      if (!human) {
        human = true;
        var key = 'pf_r_' + r + location.pathname;
        if (!sessionStorage.getItem(key)) { sessionStorage.setItem(key, '1'); ping('OPENED'); }
      }
      var h = document.documentElement;
      if (!sent75 && (h.scrollTop + innerHeight) / h.scrollHeight > 0.75) { sent75 = true; ping('SCROLLED 75%'); }
    }
    ['scroll', 'pointermove', 'touchstart', 'keydown', 'wheel'].forEach(function (ev) { addEventListener(ev, onHuman, { passive: true }); });
    setInterval(function () {
      if (human && !sent30 && Date.now() - t0 >= 30000 && document.visibilityState === 'visible') { sent30 = true; ping('READING 30s+'); }
    }, 5000);
  } catch (e) {}
})();

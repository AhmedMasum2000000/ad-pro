/* The enquiry form: checks it, then opens WhatsApp or a mail with the message
   written. Listens on the document, so it keeps working after a page change
   that does not reload the browser. No data is sent anywhere by this file. */
(function () {
  var BN = '০১২৩৪৫৬৭৮৯';
  function val(f, n) { return (f.elements[n].value || '').trim(); }
  function phone(v) {
    v = v.replace(/[০-৯]/g, function (c) { return BN.indexOf(c); }).replace(/[^\d+]/g, '');
    if (/^\+?8801[3-9]\d{8}$/.test(v)) return v.replace(/^\+?88/, '');
    if (/^01[3-9]\d{8}$/.test(v)) return v;
    if (/^\+(?!880)\d{8,15}$/.test(v)) return v;
    return '';
  }
  function mark(el, msg) {
    var id = el.id + '-err', p = document.getElementById(id);
    if (!msg) {
      if (p) p.remove();
      el.removeAttribute('aria-invalid');
      el.removeAttribute('aria-describedby');
      return true;
    }
    if (!p) {
      p = document.createElement('p');
      p.id = id;
      p.className = 'enquiry__err';
      el.parentNode.appendChild(p);
    }
    p.textContent = msg;
    el.setAttribute('aria-invalid', 'true');
    el.setAttribute('aria-describedby', id);
    return false;
  }
  function check(f) {
    var e = f.elements;
    var bad = [
      [e.name, val(f, 'name') ? '' : 'Please enter your name.'],
      [e.phone, phone(val(f, 'phone')) ? '' : 'Please enter a mobile number we can call, like 01712345678.'],
      [e.area, val(f, 'area') ? '' : 'Please tell us the city or area.']
    ].filter(function (x) { return !mark(x[0], x[1]); });
    if (bad.length) bad[0][0].focus();
    return !bad.length;
  }
  function message(f) {
    return [
      f.getAttribute('data-enquiry'),
      'Hello AD PRO, please send my three best billboard spots, what is free, and a free mockup.',
      'Name: ' + val(f, 'name'),
      'Mobile: ' + phone(val(f, 'phone')),
      'Customers: ' + (val(f, 'customers') || 'Not given'),
      'City or area: ' + val(f, 'area'),
      'Start: ' + (val(f, 'start') || 'Not fixed'),
      'Length: ' + (val(f, 'length') || 'Not sure yet'),
      'Type: ' + (val(f, 'type') || 'Please advise'),
      'Budget: ' + (val(f, 'budget') || 'Not given')
    ].join('\n');
  }
  document.addEventListener('submit', function (ev) {
    var f = ev.target;
    if (!f || !f.hasAttribute || !f.hasAttribute('data-enquiry')) return;
    ev.preventDefault();
    if (!check(f)) return;
    var mail = !!(ev.submitter && ev.submitter.value === 'mail');
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'adpro_enquiry', method: mail ? 'email' : 'whatsapp', page: f.getAttribute('data-enquiry') });
    if (mail) {
      location.href = f.getAttribute('action') + '?subject=' +
        encodeURIComponent(f.getAttribute('data-enquiry') + ' Billboard enquiry') + '&body=' + encodeURIComponent(message(f));
      return;
    }
    var url = 'https://wa.me/' + f.getAttribute('data-whatsapp') + '?text=' + encodeURIComponent(message(f));
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (x) { /* already on another site */ } } else { location.href = url; }
  });
})();

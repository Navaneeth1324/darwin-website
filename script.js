/* Darwin Technologies & Exports — site behaviour */
{
  // ---- Edit these to update contact details shown in the footer ----
  const PHONE = ''; // e.g. '+91 98xxx xxxxx'. Leave empty to show the email instead.
  const EMAIL = 'darwintechexports@gmail.com';

  // ---- Google Form that receives the site assessment requests ----
  // Each site field is sent to the matching question in your Google Form.
  // To find an entry id: in Google Forms, open the ⋮ menu > Get pre-filled link,
  // fill every question, click Get link, and read the entry.NNNN numbers in it.
  const GFORM = {
    id: '1FAIpQLSdb9Ds1zMjF_eppnXf67zhFOgjRk84pXOAHJpKMeotSjrKndg',
    fields: {
      name: 'entry.1851412051',     // Full Name
      company: 'entry.380382882',   // Company Name
      phone: 'entry.305056315',     // Phone Number
      region: 'entry.137533498',    // Project Region (In India / Out of India)
      country: 'entry.761501037',   // Country, if outside India
      service: 'entry.907638279',   // Type of service needed
      message: 'entry.1845347806',  // Message describing your enquiry
    },
  };

  // ---- Project list (Experience page) ----
  // type: 'pfoe' = Fibre oil (PFOE), 'kernel' = Kernel & PKC, 'mill' = Mill capacity
  const PROJECTS = [
    ['288 TPD PFOE','Kim Loong Palm Oil Mills Sdn Bhd','Kim Loong Resources Berhad','Kota Tinggi, Malaysia',2007,'pfoe'],
    ['360 TPD PFOE','Sungei Kahang POM Sdn Bhd','Sungei Kahang POM','Sg Kahang, Malaysia',2009,'pfoe'],
    ['288 TPD PFOE','Bell Biochem Sdn Bhd','Bell Group of Companies','Yong Peng, Malaysia',2010,'pfoe'],
    ['80 MT/hr FFB','Desa Kim Loong Palm Oil Mill Sdn Bhd','Kim Loong Resources Berhad','Keningau, Malaysia',2010,'mill'],
    ['360 TPD PFOE','KKSL Nutri Oil Sdn Bhd','Kilang Kelapa Sawit Lekir','Setiawan, Malaysia',2010,'pfoe'],
    ['252 TPD PFOE','Endau Palm Oil Mill','Ultimate Palms Sdn Bhd','Endau, Malaysia',2011,'pfoe'],
    ['252 TPD PFOE','Rompin Palm Oil Mill','Ultimate Palms Sdn Bhd','Rompin, Malaysia',2011,'pfoe'],
    ['120 TPH FFB','Gunong Pertanian Sdn Bhd','KLK Berhad','Paloh, Johor, Malaysia',2011,'mill'],
    ['120 TPD PKC','Sungkit Enterprise Sdn Bhd','Kim Loong Resources Berhad','Kota Tinggi, Malaysia',2012,'kernel'],
    ['288 TPD PFOE','Bell Sri Lingga Sdn Bhd','Bell Group of Companies','Melaka, Malaysia',2012,'pfoe'],
    ['PFOE + PKC','Eonchem Biomass S/B','Eonmetall Group Berhad','Penang, Malaysia',2012,'pfoe kernel'],
    ['90 TPH FFB','CP Hexchem Sdn Bhd','Charuk Putting POM Sdn Bhd','Temerloh, Malaysia',2012,'mill'],
    ['90 TPH FFB','Asia Ecogreen S/B','JC Chang Group','Lahad Datu, Malaysia',2012,'mill'],
    ['388 TPD PFOE','PT Bangun Jaya Alam Permai','PT Best Agro Group','Kalimantan Tengah, Indonesia',2012,'pfoe'],
    ['504 TPD PKC','PT Adei Plantation & Industry','KLK Berhad','Mandau, Riau, Indonesia',2012,'kernel'],
    ['900 TPD Kernel','KLK Premier Oil Sdn Bhd','KLK Berhad','Lahad Datu, Malaysia',2014,'kernel'],
    ['90 TPH FFB','ST Solvent Sdn Bhd','ST Palm Oil Mill Sdn Bhd','Teluk Intan, Malaysia',2014,'mill'],
    ['90 TPH FFB','Melewar Properties S/B','JC Chang Group','Lahad Datu, Malaysia',2015,'mill'],
    ['60 TPH FFB PFOE','Felcra Berhad','Felcra Berhad','Perak, Malaysia',2016,'pfoe'],
    ['288 TPD PFOE','Bell Biotech Sdn Bhd','Bell Group of Companies','Melaka, Malaysia',null,'pfoe'],
    ['288 TPD PFOE','Bell Biotech Sdn Bhd','Bell Group of Companies','Johor, Malaysia',null,'pfoe'],
    ['288 TPD PFOE','Bell Biotech Sdn Bhd','Bell Group of Companies','Sabah, Malaysia',null,'pfoe'],
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile menu
  const btn = $('.menu-btn'), nav = $('.nav');
  if (btn && nav) btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  // Phone reveal
  $$('.phone-btn').forEach(b => b.addEventListener('click', () => {
    const t = PHONE || EMAIL;
    const a = document.createElement('a');
    a.href = (PHONE ? 'tel:' + PHONE.replace(/\s/g, '') : 'mailto:' + EMAIL);
    a.textContent = t;
    a.style.color = 'var(--accent)';
    b.replaceWith(a);
  }));

  // Count-up numbers
  const countUp = el => {
    const end = +el.dataset.count, dur = 1200, t0 = performance.now();
    if (reduce) { el.textContent = end; return; }
    const tick = t => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Projects page
  const list = $('#project-list');
  if (list) {
    const render = f => {
      list.innerHTML = PROJECTS.filter(p => f === 'all' || p[5].split(' ').includes(f)).map(p => `
        <article class="proj">
          <div class="top"><span class="cap">${esc(p[0])}</span><span class="yr">${p[4] ?? '—'}</span></div>
          <h3>${esc(p[1])}</h3>
          <div class="grp">${esc(p[2])}</div>
          <div class="bot"><span>${esc(p[3])}</span>${p[4] ? '<span class="badge">Completed</span>' : '<span class="badge prog">In progress</span>'}</div>
        </article>`).join('');
    };
    render('all');
    $$('.chip').forEach(c => c.addEventListener('click', () => {
      $$('.chip').forEach(x => x.classList.toggle('on', x === c));
      render(c.dataset.f);
    }));
  }
  const chart = $('#chart');
  if (chart) {
    const by = {};
    PROJECTS.forEach(p => p[4] && (by[p[4]] = (by[p[4]] || 0) + 1));
    const years = Object.keys(by).sort(), max = Math.max(...Object.values(by));
    chart.innerHTML = years.map(y => `
      <div class="col"><span class="n">${by[y]}</span>
      <div class="bar" style="height:${by[y] / max * 80}%;transform:scaleY(${reduce ? 1 : 0})"></div>
      <span class="y">${y}</span></div>`).join('');
  }

  // Scroll reveal + triggers
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('in');
    $$('[data-count]', el).forEach(countUp);
    if (el.dataset.count) countUp(el);
    $$('.bar', el).forEach(b => b.style.transform = 'scaleY(1)');
    io.unobserve(el);
  }), { threshold: 0.15 });
  $$('.reveal').forEach(el => io.observe(el));

  // Site assessment form
  const form = $('#assess-form');
  if (form) form.addEventListener('change', () => {
    const out = form.elements.region.value === 'Out of India';
    $('#country-row').classList.toggle('hidden', !out);
  });
  if (form) form.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = $('#form-msg');
    const btn = form.querySelector('button[type=submit]');
    const data = new URLSearchParams();
    for (const [k, entry] of Object.entries(GFORM.fields)) {
      const el = form.elements[k];
      if (!entry || !el) continue;
      let v = el.value.trim();
      if (k === 'phone') v = v.replace(/[^\d+]/g, '');
      if (v) data.append(entry, v);
    }
    btn.disabled = true;
    try {
      if (form.elements['bot-field'].value) throw 0; // spam trap
      if (![...data.keys()].length) throw 0;
      // Google Forms does not reply to other websites, so the answer is unreadable ("no-cors").
      // If the request goes out without a network error, the response was recorded.
      await fetch(`https://docs.google.com/forms/d/e/${GFORM.id}/formResponse`, { method: 'POST', mode: 'no-cors', body: data });
      form.reset();
      msg.textContent = 'Thank you. Your details have been sent and our engineers will get back to you shortly.';
    } catch {
      msg.textContent = 'We could not send this from here. Please email ' + EMAIL + ' with your mill details.';
    }
    btn.disabled = false;
    msg.classList.remove('hidden');
  });
}

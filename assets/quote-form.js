/*
  Guided quote form (contact.html)
  To change the questions, edit SERVICES below.
  Each question: { q: label, type: 'text' | 'choice' | 'multi' | 'date', options: [...], hint: placeholder }
  `match` lists the words that ?service=... links can use to pre-select a service.
*/
(() => {
  const WHATSAPP = '254714858943';
  const YES_NO = ['Yes', 'No', 'Not sure'];
  const t = (q, hint) => ({ q, type: 'text', hint: hint || '' });
  const c = (q, options) => ({ q, type: 'choice', options });
  const m = (q, options) => ({ q, type: 'multi', options });
  const d = q => ({ q, type: 'date' });

  const SERVICES = [
    { id: 'bookkeeping', name: 'Bookkeeping & Reporting', match: ['bookkeeping'], questions: [
      t('Which accounting software do you use?', 'e.g. QuickBooks, Zoho Books, Excel, none'),
      c('Do you need setup or migration?', ['Setup', 'Migration', 'Both', 'Neither', 'Not sure']),
      t('How many transactions do you have each month?', 'An estimate is fine'),
      t('How many bank and payment accounts?', 'e.g. 2 bank accounts, 1 M-Pesa till'),
      t('How many months are outstanding?', 'e.g. 3 months, or none'),
      m('What do you need tracked?', ['Invoices', 'Expenses', 'Debtors', 'Suppliers']),
      t('Which reports do you need?', 'e.g. profit and loss, cash flow'),
      c('How often do you need reports?', ['Weekly', 'Monthly', 'Quarterly', 'Annually', 'Not sure']),
      t('Who will approve the reports?', 'Role, e.g. owner or manager')
    ] },
    { id: 'taxation', name: 'Taxation & Compliance', match: ['taxation', 'tax'], questions: [
      t('Which country is involved?', 'e.g. Kenya'),
      t('Which tax types are involved?', 'e.g. VAT, PAYE, rental income'),
      c('Are you VAT registered?', YES_NO),
      c('For Kenya, do you use eTIMS?', [...YES_NO, 'Not in Kenya']),
      m('Do your invoices have any of these problems?', ['Missing', 'Incorrect', 'Mismatched', 'None']),
      t('How many invoices are involved?', 'An estimate is fine'),
      t('How many periods are outstanding?', 'e.g. 4 months of VAT'),
      t('Are there any deadlines or notices?', 'e.g. KRA notice due 20 January'),
      m('What do you need?', ['Records review', 'Historical cleanup', 'Authorised filing']),
      t('Who currently handles tax matters?', 'e.g. owner, accountant, nobody')
    ] },
    { id: 'stock', name: 'Stock & Inventory', match: ['stock', 'inventory'], questions: [
      t('What types of stock do you hold?', 'e.g. wines and spirits, groceries'),
      t('How many products, roughly?', 'e.g. 400 items'),
      t('How many locations, and where?', 'e.g. 2 shops in Embakasi'),
      t('Which POS or stock system do you use?', 'Name of system, or none'),
      t('When was the last stock count?', 'e.g. last month, never'),
      m('What do you need?', ['Physical counting', 'Variance reports', 'Remote reporting']),
      c('How often?', ['Once', 'Weekly', 'Monthly', 'Quarterly', 'Not sure']),
      t('What discrepancies or wastage should we investigate?', 'Anything that concerns you')
    ] },
    { id: 'payroll', name: 'Payroll', match: ['payroll'], questions: [
      t('In which countries are employees based?', 'e.g. Kenya'),
      t('How many people are on payroll?', 'e.g. 15'),
      c('How often is payroll run?', ['Weekly', 'Every two weeks', 'Monthly', 'Other']),
      c('How are workers paid?', ['Salaried', 'Hourly', 'Mixed']),
      t('Which payroll software do you use?', 'Name of software, or none'),
      t('Which allowances and deductions apply?', 'e.g. house allowance, PAYE, SHIF, NSSF'),
      t('Which payroll reports do you need?', 'e.g. payslips, monthly summary'),
      d('When is the next payroll date?'),
      c('Is historical correction required?', YES_NO)
    ] },
    { id: 'hr', name: 'HR & Recruitment', match: ['hr', 'recruitment'], questions: [
      t('How many employees do you have?', 'e.g. 20'),
      t('Where do they work?', 'e.g. Nairobi office, remote'),
      m('What do you need?', ['Employee records', 'Onboarding', 'Leave administration', 'Recruitment support']),
      t('How many vacancies, and which roles?', 'e.g. 2 cashiers, 1 supervisor'),
      t('What is your timeline?', 'e.g. hired by end of March'),
      t('What deliverables do you expect?', 'e.g. shortlist, contracts, HR files'),
      c('Is there an existing HR officer?', ['Yes', 'No']),
      t('Who makes final decisions?', 'Role, e.g. director')
    ] },
    { id: 'operations', name: 'Operations Support', match: ['operations'], questions: [
      t('Which tasks need support?', 'e.g. order processing, scheduling'),
      t('What is the expected monthly volume?', 'e.g. 300 orders'),
      t('How many locations or teams are involved?', 'e.g. 1 office, 3 teams'),
      t('Which software is used?', 'e.g. Excel, Odoo'),
      t('What hours and time zone are required?', 'e.g. 8am to 5pm, Nairobi time'),
      t('Which languages are required?', 'e.g. English, Swahili'),
      t('What outcome would make this engagement successful?', 'What should be better afterwards?')
    ] },
    { id: 'bpo', name: 'Remote BPO Partnership', match: ['bpo', 'partnership'], questions: [
      t('What type of firm are you?', 'e.g. accounting firm'),
      t('How many client accounts need support?', 'e.g. 12'),
      t('What tasks do you expect us to handle?', 'e.g. bookkeeping, payroll processing'),
      t('What hours do you expect?', 'e.g. 20 hours a week'),
      t('What turnaround times do you expect?', 'e.g. within 48 hours'),
      t('Who reviews the work?', 'Role, e.g. senior accountant'),
      c('Is subcontracting permitted under your client agreements?', YES_NO),
      t('Are there data-location restrictions?', 'e.g. data must stay in the UK, or none'),
      c('Do you prefer a pilot or an ongoing contract?', ['Pilot', 'Ongoing contract', 'Not sure'])
    ] }
  ];

  const form = document.getElementById('enquiry');
  if (!form) return;
  const picker = document.getElementById('service-picker');
  const groups = document.getElementById('service-questions');
  const error = document.getElementById('service-error');

  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };
  const chip = (type, name, value) =>
    el('label', { className: 'chip' }, el('input', { type, name, value }), el('span', { textContent: value }));

  const field = (question, name) => {
    if (question.type === 'choice' || question.type === 'multi') {
      const type = question.type === 'choice' ? 'radio' : 'checkbox';
      const chips = el('div', { className: 'chips' }, ...question.options.map(o => chip(type, name, o)));
      if (type === 'radio') {
        // Optional questions: clicking the selected answer again clears it.
        let last = null;
        chips.addEventListener('click', e => {
          if (e.target.type !== 'radio') return;
          if (last === e.target) { e.target.checked = false; last = null; } else last = e.target;
        });
      }
      return el('fieldset', { className: 'question' }, el('legend', { textContent: question.q }), chips);
    }
    return el('label', { className: 'question' }, question.q,
      el('input', { type: question.type, name, placeholder: question.hint || '' }));
  };

  const boxes = {};
  for (const service of SERVICES) {
    const option = chip('checkbox', 'service', service.name);
    boxes[service.id] = option.querySelector('input');
    picker.append(option);

    // Hidden groups are disabled so they are skipped, but typed answers survive un-ticking.
    const group = el('fieldset', { className: 'question-group', hidden: true, disabled: true },
      el('legend', { textContent: service.name }),
      ...service.questions.map((question, i) => field(question, `${service.id}-${i}`)));
    groups.append(group);

    boxes[service.id].addEventListener('change', e => {
      group.hidden = group.disabled = !e.target.checked;
      error.hidden = true;
    });
  }
  picker.append(chip('checkbox', 'service', 'Other / Not sure'));
  picker.addEventListener('change', () => { error.hidden = true; });

  const requested = (new URLSearchParams(location.search).get('service') || '').toLowerCase().split(/[^a-z]+/);
  const preset = SERVICES.find(s => s.match.some(word => requested.includes(word)));
  if (preset) {
    boxes[preset.id].checked = true;
    boxes[preset.id].dispatchEvent(new Event('change', { bubbles: true }));
  }

  const status = document.getElementById('form-status');
  const submit = form.querySelector('[type=submit]');
  const showStatus = (text, isError) => {
    status.textContent = text;
    status.classList.toggle('is-error', Boolean(isError));
    status.hidden = false;
  };

  // Returns the enquiry, or null if a required answer is missing.
  const read = () => {
    if (!form.reportValidity()) return null;
    const data = new FormData(form);
    const chosen = data.getAll('service');
    if (!chosen.length) {
      error.hidden = false;
      picker.querySelector('input').focus();
      return null;
    }
    const get = name => (data.get(name) || '').trim();
    const details = [];
    for (const service of SERVICES) {
      if (!chosen.includes(service.name)) continue;
      const answers = service.questions
        .map((question, i) => [question.q, data.getAll(`${service.id}-${i}`).map(v => v.trim()).filter(Boolean).join(', ')])
        .filter(([, answer]) => answer);
      if (answers.length) details.push([`*${service.name}*`, ...answers.map(([q, a]) => `- ${q} ${a}`)].join('\n'));
    }
    if (get('message')) details.push(`More details: ${get('message')}`);
    return {
      name: get('name'), business: get('business'), email: get('email'), phone: get('phone'),
      website: get('website'), services: chosen.join(', '), details: details.join('\n\n')
    };
  };

  // GitHub Pages cannot run PHP, so the github.io copy sends quotes by WhatsApp only
  // and shows the Gmail address. The real domain is not affected.
  const whatsappButton = document.getElementById('send-whatsapp');
  if (location.hostname.endsWith('.github.io')) {
    submit.hidden = true;
    whatsappButton.textContent = 'Send request via WhatsApp ↗';
    whatsappButton.classList.replace('outline', 'gold');
    form.querySelector('small.note').textContent = 'This opens WhatsApp with your details filled in. Nothing is stored on this website. Please do not include passwords or PINs.';
    form.querySelector('[name=email]').closest('label').querySelector('.hint').remove();
    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
      link.href = 'mailto:mulingafrancis@gmail.com';
      link.textContent = 'mulingafrancis@gmail.com';
    });
    form.addEventListener('submit', e => { e.preventDefault(); e.stopImmediatePropagation(); whatsappButton.click(); });
  }

  // Main route: email, through send-quote.php
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const enquiry = read();
    if (!enquiry) return;
    submit.disabled = true;
    showStatus('Sending your request...');
    try {
      const response = await fetch('send-quote.php', { method: 'POST', body: new URLSearchParams(enquiry) });
      const result = await response.json();
      if (!result.ok) { showStatus(result.message, true); return; }
      form.reset();
      groups.querySelectorAll('.question-group').forEach(g => { g.hidden = g.disabled = true; });
      showStatus('Thank you. Your request has been sent and we will get back to you.' +
        (enquiry.email ? ' We have also emailed you a confirmation.' : ''));
    } catch {
      showStatus('We could not send your request. Please try again, or use the WhatsApp button. Your answers are still here.', true);
    } finally {
      submit.disabled = false;
    }
  });

  // Alternative route: WhatsApp, with the same details
  whatsappButton.addEventListener('click', () => {
    const q = read();
    if (!q) return;
    const text = ['Hello Brickville Group, I would like to request a quote.', '',
      `Name: ${q.name}`, `Business: ${q.business || 'Not provided'}`, `Email: ${q.email || 'Not provided'}`,
      `Phone: ${q.phone}`, `Services: ${q.services}`, ...(q.details ? ['', q.details] : [])].join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
})();

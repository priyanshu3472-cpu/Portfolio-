import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEnquiryMailtoUrl,
  buildEnquirySubject,
  buildEnquirySummaryText,
  buildEnquiryWhatsAppUrl,
  buildFormSubmitPayload,
  createInitialHireState,
  getProgressPercent,
  HIRE_CURRENCIES,
  HIRE_EMAIL_SUBJECT_PREFIX,
  submitHireEnquiry,
  validateHireStep,
} from './hireEnquiry';

test('INR pricing starts at ₹25,000 with 4 clean tiers', () => {
  assert.equal(HIRE_CURRENCIES.INR.startingPrice, '₹25,000');
  assert.equal(HIRE_CURRENCIES.INR.tiers.length, 4);
  assert.equal(HIRE_CURRENCIES.INR.tiers[0], 'Under ₹25,000');
  assert.equal(HIRE_CURRENCIES.INR.tiers[1], '₹25,000 – ₹75,000');
  assert.equal(HIRE_CURRENCIES.USD.startingPrice, '$300');
  assert.equal(HIRE_CURRENCIES.GBP.startingPrice, '£240');
});

test('validateHireStep enforces required choices on every step with clear messages', () => {
  const state = createInitialHireState();
  assert.equal(validateHireStep(1, state), null);
  assert.equal(validateHireStep(1, { ...state, service: '' }), 'Choose what you need built.');

  assert.equal(validateHireStep(2, state), 'Choose an estimated budget range.');
  assert.equal(validateHireStep(2, { ...state, budget: '₹25,000 – ₹75,000' }), null);

  assert.equal(validateHireStep(3, state), "Choose when you'd like to start.");
  assert.equal(validateHireStep(3, { ...state, timeline: 'Within a month' }), null);

  assert.equal(validateHireStep(4, state), 'Choose who this project is for.');
  assert.equal(validateHireStep(4, { ...state, clientType: 'A startup' }), null);

  assert.match(validateHireStep(5, state) ?? '', /name/i);
  assert.match(validateHireStep(5, { ...state, name: 'Aarav', email: 'bad-email' }) ?? '', /email/i);
  assert.match(
    validateHireStep(5, { ...state, name: 'Aarav', email: 'aarav@studio.in', phone: '123' }) ?? '',
    /phone/i
  );
  assert.match(
    validateHireStep(5, {
      ...state,
      name: 'Aarav',
      email: 'aarav@studio.in',
      phone: '+91 98765 43210',
      about: 'Short',
    }) ?? '',
    /building/i
  );
  assert.equal(
    validateHireStep(5, {
      ...state,
      name: 'Aarav',
      email: 'aarav@studio.in',
      phone: '+91 98765 43210',
      about: 'We need a clean product landing page with interactive demos.',
    }),
    null
  );
});

test('getProgressPercent maps steps 1..5 to 20..100', () => {
  assert.equal(getProgressPercent(1), 20);
  assert.equal(getProgressPercent(3), 60);
  assert.equal(getProgressPercent(5), 100);
});

test('subject tag, mailto, WhatsApp, and FormSubmit payload include [SENPAI HIRE] and all fields', () => {
  const completed = {
    ...createInitialHireState(),
    service: 'Website or web app',
    currency: 'INR' as const,
    budget: '₹25,000 – ₹75,000',
    timeline: 'Within a month',
    clientType: 'A startup',
    name: 'Aarav Mehta',
    email: 'aarav@northwind.in',
    phone: '+91 98765 43210',
    companyOrWebsite: 'northwind.in',
    about: 'Launching a fast marketing site and creator showcase.',
  };

  const subject = buildEnquirySubject(completed);
  assert.ok(subject.startsWith(HIRE_EMAIL_SUBJECT_PREFIX));
  assert.ok(subject.includes('₹25,000 – ₹75,000'));
  assert.ok(subject.includes('Aarav Mehta'));

  const payload = buildFormSubmitPayload(completed);
  assert.equal(payload._subject, subject);
  assert.equal(payload._replyto, 'aarav@northwind.in');
  assert.equal(payload._template, 'table');
  assert.equal(payload.Budget, '₹25,000 – ₹75,000 (INR)');

  const summary = buildEnquirySummaryText(completed);
  assert.ok(summary.includes('₹25,000 – ₹75,000'));
  assert.ok(summary.includes('northwind.in'));

  const mailto = buildEnquiryMailtoUrl('priyanshu3472@gmail.com', completed);
  assert.ok(mailto.startsWith('mailto:priyanshu3472@gmail.com?subject='));
  assert.ok(mailto.includes(encodeURIComponent('[SENPAI HIRE]')));

  const wa = buildEnquiryWhatsAppUrl('+91 97716 41147', completed);
  assert.ok(wa.startsWith('https://wa.me/919771641147?text='));
  assert.ok(wa.includes(encodeURIComponent('Within a month')));
});

test('submitHireEnquiry sends to FormSubmit AJAX endpoint and falls back cleanly on network failure', async () => {
  const completed = {
    ...createInitialHireState(),
    budget: '₹25,000 – ₹75,000',
    timeline: 'Within a month',
    clientType: 'A startup',
    name: 'Aarav Mehta',
    email: 'aarav@studio.in',
    phone: '+91 98765 43210',
    about: 'Building a modern interactive web application.',
  };

  let requestedUrl = '';
  const okFetch = (async (input: RequestInfo | URL) => {
    requestedUrl = String(input);
    return new Response(JSON.stringify({ success: 'true' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  const sentResult = await submitHireEnquiry('priyanshu3472@gmail.com', completed, '', okFetch);
  assert.equal(sentResult.ok, true);
  assert.equal(sentResult.status, 'sent');
  assert.equal(requestedUrl, 'https://formsubmit.co/ajax/priyanshu3472%40gmail.com');

  const failingFetch = (async () => {
    throw new Error('Network offline');
  }) as typeof fetch;

  const fallbackResult = await submitHireEnquiry(
    'priyanshu3472@gmail.com',
    completed,
    '',
    failingFetch
  );
  assert.equal(fallbackResult.ok, false);
  assert.equal(fallbackResult.status, 'fallback');
});

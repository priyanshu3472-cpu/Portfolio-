export type HireCurrency = 'USD' | 'GBP' | 'INR';
export type HireStep = 1 | 2 | 3 | 4 | 5;

export interface HireEnquiryState {
  service: string;
  currency: HireCurrency;
  budget: string;
  timeline: string;
  clientType: string;
  name: string;
  email: string;
  phone: string;
  companyOrWebsite: string;
  about: string;
}

export interface CurrencyConfig {
  code: HireCurrency;
  label: string;
  startingPrice: string;
  tiers: string[];
}

export const HIRE_SERVICES: string[] = [
  'Website or web app',
  'Mobile app or web game',
  'UI/UX design for a product',
  'Social media & creator bio hub',
  'Sales & brand outreach support',
  'I have a question about this website',
];

export const HIRE_CURRENCIES: Record<HireCurrency, CurrencyConfig> = {
  USD: {
    code: 'USD',
    label: 'USD $',
    startingPrice: '$300',
    tiers: ['Under $300', '$300 – $900', '$900 – $2,500', '$2,500 or more'],
  },
  GBP: {
    code: 'GBP',
    label: 'GBP £',
    startingPrice: '£240',
    tiers: ['Under £240', '£240 – £700', '£700 – £2,000', '£2,000 or more'],
  },
  INR: {
    code: 'INR',
    label: 'INR ₹',
    startingPrice: '₹25,000',
    tiers: ['Under ₹25,000', '₹25,000 – ₹75,000', '₹75,000 – ₹2 lakh', '₹2 lakh or more'],
  },
};

export const HIRE_CURRENCY_ORDER: HireCurrency[] = ['USD', 'GBP', 'INR'];

export const HIRE_TIMELINES: string[] = [
  'Within a month',
  'In 1 to 3 months',
  "I'm flexible",
  'Just exploring for now',
];

export const HIRE_CLIENT_TYPES: string[] = [
  'An established business',
  'A startup',
  'An agency, for one of its clients',
  'A personal project',
];

export function createInitialHireState(): HireEnquiryState {
  return {
    service: HIRE_SERVICES[0],
    currency: 'INR',
    budget: '',
    timeline: '',
    clientType: '',
    name: '',
    email: '',
    phone: '',
    companyOrWebsite: '',
    about: '',
  };
}

export function getProgressPercent(step: HireStep): number {
  return Math.round((step / 5) * 100);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateHireStep(step: HireStep, state: HireEnquiryState): string | null {
  switch (step) {
    case 1:
      return state.service.trim() ? null : 'Choose what you need built.';
    case 2:
      return state.budget.trim() ? null : 'Choose an estimated budget range.';
    case 3:
      return state.timeline.trim() ? null : "Choose when you'd like to start.";
    case 4:
      return state.clientType.trim() ? null : 'Choose who this project is for.';
    case 5: {
      if (!state.name.trim()) return 'Enter your name so I know who to reply to.';
      if (!state.email.trim() || !EMAIL_PATTERN.test(state.email.trim())) {
        return 'Enter a valid email address.';
      }
      if (!state.phone.trim() || state.phone.replace(/\D/g, '').length < 7) {
        return 'Enter a valid phone or WhatsApp number.';
      }
      if (!state.about.trim() || state.about.trim().length < 10) {
        return 'Add a short note about what you are building.';
      }
      return null;
    }
  }
}

export const HIRE_EMAIL_SUBJECT_PREFIX = '[SENPAI HIRE]';

export function buildEnquirySubject(state: HireEnquiryState): string {
  const clientName = state.name.trim() || 'New Client';
  const budgetPart = state.budget ? ` (${state.budget})` : '';
  return `${HIRE_EMAIL_SUBJECT_PREFIX} ${state.service}${budgetPart} — ${clientName}`;
}

export function buildEnquirySummaryText(state: HireEnquiryState): string {
  const lines = [
    'Project Enquiry for Priyanshu Kumar (senpai)',
    '------------------------------------------',
    `Need: ${state.service}`,
    `Budget (${state.currency}): ${state.budget}`,
    `Timeline: ${state.timeline}`,
    `For: ${state.clientType}`,
    '',
    `Name: ${state.name.trim()}`,
    `Email: ${state.email.trim()}`,
    `Phone: ${state.phone.trim()}`,
  ];

  if (state.companyOrWebsite.trim()) {
    lines.push(`Company / Website: ${state.companyOrWebsite.trim()}`);
  }

  lines.push('', 'About the project:', state.about.trim());
  return lines.join('\n');
}

export function buildEnquiryMailtoUrl(recipientEmail: string, state: HireEnquiryState): string {
  const subject = buildEnquirySubject(state);
  const body = buildEnquirySummaryText(state);
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildEnquiryWhatsAppUrl(phoneWithCountryCode: string, state: HireEnquiryState): string {
  const digits = phoneWithCountryCode.replace(/\D/g, '');
  const message = buildEnquirySummaryText(state);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export interface FormSubmitPayload {
  _subject: string;
  _replyto: string;
  _template: 'table';
  _captcha: 'false';
  _honey: string;
  Service: string;
  Budget: string;
  Timeline: string;
  Client_Type: string;
  Name: string;
  Email: string;
  Phone: string;
  Company_or_Website: string;
  Project_Details: string;
}

export function buildFormSubmitPayload(
  state: HireEnquiryState,
  honeypot = ''
): FormSubmitPayload {
  return {
    _subject: buildEnquirySubject(state),
    _replyto: state.email.trim(),
    _template: 'table',
    _captcha: 'false',
    _honey: honeypot,
    Service: state.service,
    Budget: `${state.budget} (${state.currency})`,
    Timeline: state.timeline,
    Client_Type: state.clientType,
    Name: state.name.trim(),
    Email: state.email.trim(),
    Phone: state.phone.trim(),
    Company_or_Website: state.companyOrWebsite.trim() || 'Not provided',
    Project_Details: state.about.trim(),
  };
}

export interface HireDeliveryResult {
  ok: boolean;
  status: 'sent' | 'fallback';
  message: string;
}

export async function submitHireEnquiry(
  recipientEmail: string,
  state: HireEnquiryState,
  honeypot = '',
  fetchImpl: typeof fetch = fetch
): Promise<HireDeliveryResult> {
  // Silently ignore bot submissions that fill the hidden honeypot field.
  if (honeypot.trim()) {
    return {
      ok: true,
      status: 'sent',
      message: 'Enquiry received.',
    };
  }

  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId =
    controller !== null ? setTimeout(() => controller.abort(), 10000) : null;

  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(buildFormSubmitPayload(state, honeypot)),
      signal: controller?.signal,
    });

    const data = (await response.json().catch(() => null)) as
      | { success?: boolean | string; message?: string }
      | null;

    const accepted =
      response.ok &&
      data !== null &&
      data.success !== false &&
      data.success !== 'false';

    if (accepted) {
      return {
        ok: true,
        status: 'sent',
        message: 'Your enquiry has been sent directly to Priyanshu.',
      };
    }

    return {
      ok: false,
      status: 'fallback',
      message:
        'Automatic email could not connect right now. Use Email or WhatsApp below to send your brief in one tap.',
    };
  } catch {
    return {
      ok: false,
      status: 'fallback',
      message:
        'Automatic email could not connect right now. Use Email or WhatsApp below to send your brief in one tap.',
    };
  } finally {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
  }
}

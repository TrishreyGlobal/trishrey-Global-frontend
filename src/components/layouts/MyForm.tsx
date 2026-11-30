import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import './MyForm.css';

// While debugging keep this hard-coded. Later: import.meta.env.VITE_FORMSPREE_FORM_ID
const FORM_ID = 'mnpdyajv';
const COMPANY_EMAIL = 'info@yourcompany.com'; // TODO: replace with the real company email

// TODO: move to src/data/services.ts and share with the Services page.
// The ids are what the "Book service" button puts in the URL: /contact?service=<id>
const SERVICES = [
  { id: 'business-services', title: 'Business Services' },
  { id: 'manpower-solutions', title: 'Manpower Solutions' },
  { id: 'advertisements', title: 'Advertisements' },
  { id: 'event-management', title: 'Event Management' },
  { id: 'security-surveillance', title: 'Security & Surveillance' },
  { id: 'it-hardware', title: 'IT Hardware Supply & Services' },
  { id: 'civil-construction', title: 'Civil Construction' },
  { id: 'tour-travel', title: 'Tour & Travel' },
];

const SUGGESTIONS = [
  "I'd like a quote. Please share pricing and timelines.",
  'Please call me to discuss my requirements.',
  'We need this starting around [date] for [number of people / units].',
  'Could you share details of similar work you have done?',
];

type Status = 'idle' | 'sending' | 'success' | 'error';

interface Values {
  name: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  message: string;
}

type Errors = Partial<Record<keyof Values, string>>;

const FIELD_ORDER: (keyof Values)[] = ['name', 'email', 'phone', 'service', 'subject', 'message'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[6-9]\d{9}$/; // Indian mobile: 10 digits, starts with 6-9

// "+91 98765 43210", "09876543210", "919876543210" -> "9876543210"
function normalizePhone(raw: string): string {
  let d = raw.replace(/[\s\-().]/g, '');
  if (d.startsWith('+91')) d = d.slice(3);
  else if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return d;
}

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (!v.phone.trim()) e.phone = 'Please enter your phone number.';
  else if (!PHONE_RE.test(normalizePhone(v.phone))) e.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (!v.service) e.service = 'Please choose a service.';
  if (v.subject.trim().length < 3) e.subject = 'Please enter a subject.';
  if (v.message.trim().length < 10) e.message = 'Please write at least 10 characters.';
  return e;
}

export  function MyForm() {
  const [params] = useSearchParams();
  const requested = params.get('service') ?? '';
  const initialService = SERVICES.some((s) => s.id === requested) ? requested : '';

  const initialValues: Values = {
    name: '',
    email: '',
    phone: '',
    service: initialService,
    subject: '',
    message: '',
  };

  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const name = e.target.name as keyof Values;
    const value = e.target.value;
    setValues((prev) => ({ ...prev, [name]: value }));
    // once a field shows an error, clear it as soon as the visitor starts fixing it
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleBlur(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const name = e.target.name as keyof Values;
    setErrors((prev) => ({ ...prev, [name]: validate(values)[name] }));
  }

  function addSuggestion(text: string) {
    setValues((prev) => ({
      ...prev,
      message: prev.message.trim() ? `${prev.message.trimEnd()} ${text}` : text,
    }));
    setErrors((prev) => ({ ...prev, message: undefined }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // bots fill the hidden field; pretend success and send nothing
    const trap = new FormData(e.currentTarget).get('_gotcha');
    if (typeof trap === 'string' && trap !== '') {
      setStatus('success');
      return;
    }

    const found = validate(values);
    setErrors(found);
    const firstBad = FIELD_ORDER.find((f) => found[f]);
    if (firstBad) {
      document.getElementById(firstBad)?.focus();
      return;
    }

    setStatus('sending');
    const serviceTitle = SERVICES.find((s) => s.id === values.service)?.title ?? values.service;

    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(), // a field named "email" lets you reply straight to the customer
          phone: `+91${normalizePhone(values.phone)}`,
          service: serviceTitle,
          subject: values.subject.trim(),
          message: values.message.trim(),
          _subject: `Consultation request: ${serviceTitle}`,
        }),
      });

      if (res.ok) {
        setStatus('success');
      } else {
        const body = await res.json().catch(() => null);
        console.error('Formspree rejected the request', res.status, body); // read this in the browser Console
        setStatus('error');
      }
    } catch (err) {
      console.error('Network error while sending the form', err); // blocked, offline, or CORS
      setStatus('error');
    }
  }

  function reset() {
    setValues(initialValues);
    setErrors({});
    setStatus('idle');
  }

  const bind = (name: keyof Values) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  const err = (name: keyof Values) =>
    errors[name] ? (
      <p id={`${name}-error`} className="fs-error" role="alert">
        {errors[name]}
      </p>
    ) : null;

  if (status === 'success') {
    return (
      <div className="fs-form fs-success" role="status">
        <h2>Thank you!</h2>
        <p>We have received your request and will contact you shortly.</p>
        <div className="fs-button-group" style={{ justifyContent: 'center' }}>
          <button className="fs-button" type="button" onClick={reset}>
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="fs-form" onSubmit={handleSubmit} noValidate>
      <fieldset>
        <legend className="fs-fieldset-title">Your details</legend>

        <div className="fs-field">
          <label className="fs-label" htmlFor="name">Full name</label>
          <input {...bind('name')} className="fs-input" type="text" autoComplete="name" placeholder="Your full name" />
          {err('name')}
        </div>

        <div className="fs-field">
          <label className="fs-label" htmlFor="email">Email address</label>
          <input {...bind('email')} className="fs-input" type="email" autoComplete="email" placeholder="you@example.com" />
          {err('email')}
        </div>

        <div className="fs-field">
          <label className="fs-label" htmlFor="phone">Phone number</label>
          <input {...bind('phone')} className="fs-input" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" />
          {err('phone')}
        </div>

        <div className="fs-field">
          <label className="fs-label" htmlFor="service">Service</label>
          <select {...bind('service')} className="fs-select">
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>
          {err('service')}
        </div>
      </fieldset>

      <fieldset>
        <legend className="fs-fieldset-title">Your request</legend>

        <div className="fs-field col-span-full">
          <label className="fs-label" htmlFor="subject">Subject</label>
          <input {...bind('subject')} className="fs-input" type="text" maxLength={100} placeholder="e.g. Quote for security services" />
          {err('subject')}
        </div>

        <div className="fs-field col-span-full">
          <label className="fs-label" htmlFor="message">Message</label>
          <textarea {...bind('message')} className="fs-textarea" maxLength={1000} placeholder="Tell us what you need" />
          {err('message')}
          <div className="fs-chips" aria-label="Message suggestions">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" className="fs-chip" onClick={() => addSuggestion(s)}>
                + {s}
              </button>
            ))}
          </div>
        </div>

        {/* honeypot: hidden from people, bots fill it in */}
        <input className="fs-hp" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        {status === 'error' && (
          <div className="fs-alert col-span-full" role="alert">
            Sorry, we could not send your request. Please try again, or email us at{' '}
            <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>.
          </div>
        )}

        <p className="fs-note col-span-full">We use your details only to respond to your enquiry.</p>

        <div className="fs-button-group">
          <button className="fs-button" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send request'}
          </button>
        </div>
      </fieldset>
    </form>
  );
}
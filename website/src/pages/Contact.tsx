import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin } from 'lucide-react';
import { PageHero, Section } from '../components/ui/Section';
import { company } from '../data/company';

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

function validate(v: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Please enter a valid email address, like name@example.com.';
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).';
  return e;
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length === 0) setSent(true);
  };

  const field = (name: keyof typeof values, label: string, type = 'text') => (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-navy-900">
        {label}
      </label>
      {name === 'message' ? (
        <textarea
          id={name}
          rows={6}
          value={values[name]}
          onChange={(e) => setValues({ ...values, [name]: e.target.value })}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-navy-900 transition focus:border-accent-500 focus:outline-none focus:ring-4 focus:ring-accent-100"
        />
      ) : (
        <input
          id={name}
          type={type}
          autoComplete={name}
          value={values[name]}
          onChange={(e) => setValues({ ...values, [name]: e.target.value })}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-navy-900 transition focus:border-accent-500 focus:outline-none focus:ring-4 focus:ring-accent-100"
        />
      )}
      {errors[name] && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-red-600">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your project"
        intro="Whether you run a campus office, a clinic, a county service or a growing business, we would like to hear about the people you serve and the problem you want to solve."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="text-2xl font-bold">Get in touch</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Send us a short note and a member of the team will reply within two working days.
            </p>
            <ul className="mt-8 space-y-5">
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy-900">Location</p>
                  <p className="text-slate-600">{company.location}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy-900">Email</p>
                  <a href={`mailto:${company.email}`} className="text-slate-600 hover:text-accent-700">
                    {company.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                  <Clock className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy-900">Office hours</p>
                  <p className="text-slate-600">{company.hours}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="card p-8 sm:p-10">
            {sent ? (
              <div className="flex flex-col items-center py-10 text-center" role="status">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" aria-hidden />
                </span>
                <h2 className="mt-5 text-2xl font-bold">Thank you, {values.name.split(' ')[0]}.</h2>
                <p className="mt-2 max-w-sm text-slate-600">
                  Your message has been received. We will reply to {values.email} within two working days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setValues({ name: '', email: '', message: '' });
                    setSent(false);
                  }}
                  className="mt-6 text-sm font-semibold text-accent-700 hover:text-accent-800"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="space-y-5">
                {field('name', 'Name')}
                {field('email', 'Email', 'email')}
                {field('message', 'Message')}
                <button
                  type="submit"
                  className="w-full rounded-full bg-accent-500 px-6 py-3.5 font-semibold text-white transition hover:bg-accent-600 sm:w-auto"
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </Section>
      <section className="bg-mist py-16">
        <div className="container-page text-center">
          <p className="mx-auto max-w-2xl font-display text-xl font-semibold leading-relaxed text-navy-900 sm:text-2xl">
            Good services start with a clear understanding of the people who use them. We look forward to building that
            understanding with you.
          </p>
        </div>
      </section>
    </>
  );
}

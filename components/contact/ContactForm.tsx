'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { formFeedback } from '@/lib/animations/variants';
import { projectTypes } from '@/lib/content/process';

type Status = 'idle' | 'submitting' | 'success' | 'error';
type Errors = Partial<Record<'name' | 'email' | 'projectType' | 'message', string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: { name: string; email: string; projectType: string; message: string }): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = 'Tell me what to call you.';
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'This address does not look complete.';
  if (!values.projectType) errors.projectType = 'Pick the closest one — it does not have to be exact.';
  if (values.message.trim().length < 20) errors.message = 'A couple of sentences is plenty. Twenty characters minimum.';
  return errors;
}

export function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState({ name: '', email: '', projectType: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState('');

  const field = (key: keyof typeof values) => ({
    id: `${uid}-${key}`,
    name: key,
    value: values[key],
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      setValues((prev) => ({ ...prev, [key]: event.target.value }));
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    },
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${uid}-${key}-error` : undefined,
  });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus('error');
      setFeedback('A few fields need another look before this can send.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string; errors?: Errors };

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setStatus('error');
        setFeedback(data.message ?? 'That did not go through. Email me directly and I will pick it up there.');
        return;
      }

      setStatus('success');
      setFeedback(data.message ?? 'Message received. I will come back to you within a day or two.');
      setValues({ name: '', email: '', projectType: '', message: '' });
    } catch {
      setStatus('error');
      setFeedback('The request never left the browser. Check your connection, or email me directly.');
    }
  }

  const isSubmitting = status === 'submitting';

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form__row">
        <div className="field" data-invalid={errors.name ? 'true' : undefined}>
          <label htmlFor={`${uid}-name`}>Your name</label>
          <input type="text" autoComplete="name" placeholder="Who is writing?" {...field('name')} />
          {errors.name ? (
            <span className="field-error" id={`${uid}-name-error`}>
              {errors.name}
            </span>
          ) : null}
        </div>

        <div className="field" data-invalid={errors.email ? 'true' : undefined}>
          <label htmlFor={`${uid}-email`}>Email</label>
          <input type="email" autoComplete="email" placeholder="where I should reply" {...field('email')} />
          {errors.email ? (
            <span className="field-error" id={`${uid}-email-error`}>
              {errors.email}
            </span>
          ) : null}
        </div>
      </div>

      <div className="field" data-invalid={errors.projectType ? 'true' : undefined}>
        <label htmlFor={`${uid}-projectType`}>Project type</label>
        <select {...field('projectType')}>
          <option value="">Choose the closest fit</option>
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.projectType ? (
          <span className="field-error" id={`${uid}-projectType-error`}>
            {errors.projectType}
          </span>
        ) : null}
      </div>

      <div className="field" data-invalid={errors.message ? 'true' : undefined}>
        <label htmlFor={`${uid}-message`}>What are you working on?</label>
        <textarea
          placeholder="What it does, who it is for, and what is annoying you about it right now."
          {...field('message')}
        />
        <span className="hint">Rough notes are fine. I would rather read the real problem than a brief.</span>
        {errors.message ? (
          <span className="field-error" id={`${uid}-message-error`}>
            {errors.message}
          </span>
        ) : null}
      </div>

      {/* Feedback animates in and out, and is announced to screen readers. */}
      <div aria-live="polite" role="status">
        <AnimatePresence mode="wait">
          {feedback ? (
            <motion.p
              key={`${status}-${feedback}`}
              className={`form-feedback ${status === 'success' ? 'form-feedback--ok' : 'form-feedback--error'}`}
              variants={formFeedback}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <span className="form-feedback__icon">
                <Icon name={status === 'success' ? 'circle-check' : 'warning'} />
              </span>
              <span>{feedback}</span>
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>

      <div>
        <Button
          type="submit"
          variant="primary"
          icon={isSubmitting ? undefined : 'paper-plane'}
          disabled={isSubmitting}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="spinner" aria-hidden="true" /> Sending
            </>
          ) : (
            'Send it over'
          )}
        </Button>
      </div>
    </form>
  );
}

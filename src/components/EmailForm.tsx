'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { PillArrow } from './PillLink';
import { CONTACT_EMAIL, LEAD_ENDPOINT } from '@/src/lib/site';

interface EmailFormProps {
  lista: 'materiais' | 'newsletter';
  submitLabel: string;
  note: string;
  successTitle: string;
  successBody: string;
}

type Status = 'idle' | 'sending' | 'sent' | 'failed';

export const EmailForm: React.FC<EmailFormProps> = ({
  lista,
  submitLabel,
  note,
  successTitle,
  successBody,
}) => {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [fieldError, setFieldError] = useState('');

  useEffect(() => {
    if (status === 'sent') successRef.current?.focus();
  }, [status]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = inputRef.current;
    if (!input || status === 'sending') return;

    if (!input.validity.valid || !input.value.trim()) {
      setStatus('idle');
      setFieldError(
        input.validity.valueMissing
          ? 'Digite seu e-mail para continuar.'
          : 'Confira o endereço. Ele deve ficar assim: nome@empresa.com.br.'
      );
      input.focus();
      return;
    }

    setFieldError('');
    setStatus('sending');
    try {
      if (!LEAD_ENDPOINT) throw new Error('NEXT_PUBLIC_LEAD_ENDPOINT não configurado');
      const response = await fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: input.value.trim(), lista }),
      });
      if (!response.ok) throw new Error(`Cadastro recusado: ${response.status}`);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div className="form-success" ref={successRef} tabIndex={-1} role="status">
        <p className="form-success-title">{successTitle}</p>
        <p>{successBody}</p>
      </div>
    );
  }

  const subject = lista === 'materiais' ? 'Materiais gratuitos' : 'Newsletter';

  return (
    <form className="email-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor={`${id}-email`}>Seu e-mail</label>
      <div className="email-form-row">
        <input
          ref={inputRef}
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="nome@empresa.com.br"
          required
          aria-invalid={fieldError ? true : undefined}
          aria-describedby={`${id}-help`}
          onChange={() => fieldError && setFieldError('')}
        />
        <button type="submit" className="pill" aria-disabled={status === 'sending'}>
          <span>{status === 'sending' ? 'Enviando…' : submitLabel}</span>
          <PillArrow />
        </button>
      </div>
      <div id={`${id}-help`} className="form-help" aria-live="polite">
        {fieldError ? (
          <p className="form-error">{fieldError}</p>
        ) : status === 'failed' ? (
          <p className="form-error">
            Não conseguimos registrar seu e-mail. Tente de novo ou escreva para{' '}
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`}>
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        ) : (
          <p>{note}</p>
        )}
      </div>
    </form>
  );
};

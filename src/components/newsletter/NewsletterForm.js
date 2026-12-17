'use client';

import { useId, useState } from 'react';
import { newsletterMessage, statusFromResponse, validateEmailInput } from '@/lib/newsletterForm';

// Formulario de newsletter (mockup v4 + lámina de estados): error y éxito con
// texto e ícono, no solo color. Valida en cliente y la API vuelve a validar.
async function subscribe(email) {
  try {
    const res = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const body = await res.json().catch(() => ({}));
    return { status: statusFromResponse(res), apiMessage: body.message };
  } catch {
    return { status: 'error' };
  }
}

function FormMessage({ id, state }) {
  if (state.status === 'success') {
    return (
      <p className="form-msg msg-ok" role="status">
        <span className="msg-ico" aria-hidden="true">✓</span>
        <span><b>Listo:</b> {state.text}</span>
      </p>
    );
  }
  if (state.status !== 'error') return null;
  return (
    <p className="form-msg msg-error" id={id} role="alert">
      <span className="msg-ico" aria-hidden="true">!</span>
      <span><b>Error:</b> {state.text}</span>
    </p>
  );
}

function inputClass(status) {
  if (status === 'error') return 'is-error';
  return status === 'success' ? 'is-ok' : undefined;
}

export default function NewsletterForm() {
  const id = useId();
  const [state, setState] = useState({ status: 'idle', text: '' });
  const done = state.status === 'success';

  const onSubmit = async (e) => {
    e.preventDefault();
    const check = validateEmailInput(new FormData(e.currentTarget).get('email'));
    if (!check.ok) return setState({ status: 'error', text: check.error });
    setState({ status: 'loading', text: '' });
    const { status, apiMessage } = await subscribe(check.email);
    setState({ status, text: newsletterMessage(status, apiMessage) });
  };

  return (
    <>
      <form onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor={`${id}-email`}>TU CORREO</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            placeholder="héroe@mazmorra.gg"
            autoComplete="email"
            className={inputClass(state.status)}
            aria-invalid={state.status === 'error' || undefined}
            aria-describedby={state.status === 'error' ? `${id}-msg` : undefined}
            readOnly={done}
          />
        </div>
        <button className="btn btn-primary" type="submit" disabled={done || state.status === 'loading'}>
          {done ? 'SUSCRITO' : state.status === 'loading' ? 'ENVIANDO…' : 'SUSCRIBIRME'}
        </button>
      </form>
      <FormMessage id={`${id}-msg`} state={state} />
    </>
  );
}

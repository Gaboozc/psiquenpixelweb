'use client';

import { useState } from 'react';

// Compartir (mockup v4): copiar enlace, X y WhatsApp. El resultado de copiar se
// anuncia con texto (role="status"), no solo con color.
export default function ArticleShare({ title, url }) {
  const [copied, setCopied] = useState('');
  const text = encodeURIComponent(title);
  const link = encodeURIComponent(url);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied('Enlace copiado.');
    } catch {
      setCopied('No se pudo copiar; copia la dirección del navegador.');
    }
  };

  return (
    <div className="share">
      <span>COMPARTIR</span>
      <button className="btn btn-ghost" type="button" onClick={copy}>
        COPIAR ENLACE
      </button>
      <a className="btn btn-ghost" href={`https://twitter.com/intent/tweet?text=${text}&url=${link}`} target="_blank" rel="noopener noreferrer">
        X / TWITTER
      </a>
      <a className="btn btn-ghost" href={`https://wa.me/?text=${text}%20${link}`} target="_blank" rel="noopener noreferrer">
        WHATSAPP
      </a>
      <p className="share-status" role="status">
        {copied}
      </p>
    </div>
  );
}

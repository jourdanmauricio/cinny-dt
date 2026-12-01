import React, { Fragment, useState, type CSSProperties, type ReactNode } from 'react';
import * as css from './dtAuth.css';
import type { PublicFaq } from './dtAuthData';

// Igual que FaqAccordion de la web: cada pregunta abre y cierra por separado y la respuesta se
// desliza. Los links de las respuestas quedan clickeables.

const URL_PATTERN = /(https?:\/\/[^\s]+)/g;
// Signos que suelen cerrar una oración pegados al link y no forman parte de él
const TRAILING_PUNCTUATION = /[.,;:!?)]+$/;

function LinkifiedText({ text }: { text: string }) {
  return (
    <>
      {text.split(URL_PATTERN).map((part, i) => {
        // eslint-disable-next-line react/no-array-index-key
        if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
        const trailing = part.match(TRAILING_PUNCTUATION)?.[0] ?? '';
        const url = trailing ? part.slice(0, -trailing.length) : part;
        return (
          // eslint-disable-next-line react/no-array-index-key
          <Fragment key={i}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {url}
            </a>
            {trailing}
          </Fragment>
        );
      })}
    </>
  );
}

function ChevronDown({ className }: { className: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function FaqAccordion({
  title,
  faqs,
  icon,
  style,
}: {
  title: string;
  faqs: PublicFaq[];
  icon: ReactNode;
  style: CSSProperties;
}) {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section className={css.FaqBlock} style={style}>
      <h3 className={css.FaqTitle}>
        {icon}
        {title}
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {faqs.map((faq) => {
          const isOpen = openIds.has(faq.id);
          const panelId = `dt-faq-${faq.id}`;
          return (
            <div key={faq.id} className={css.FaqItem}>
              <button
                type="button"
                onClick={() => toggle(faq.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={css.FaqQuestion}
              >
                {faq.question}
                <span className={css.FaqChevron}>
                  <ChevronDown
                    className={`${css.FaqChevronIcon} ${isOpen ? css.FaqChevronOpen : ''}`}
                  />
                </span>
              </button>
              <div
                id={panelId}
                role="region"
                className={`${css.FaqPanel} ${isOpen ? css.FaqPanelOpen : ''}`}
              >
                {/* inert: con la respuesta cerrada, sus links no reciben el foco */}
                <div style={{ overflow: 'hidden' }} {...(isOpen ? {} : { inert: '' })}>
                  <p className={css.FaqAnswer}>
                    <LinkifiedText text={faq.answer} />
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

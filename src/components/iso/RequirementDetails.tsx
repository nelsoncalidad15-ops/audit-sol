import React from 'react';
import { AuditItem } from '../../types/audit';

const BRAND_HEADER_RE = /^(VW After Sales|VW Sales|VWCV After Sales|VWCV Sales):$/;

function FormattedRequirementText({ text }: { text: string }) {
  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (BRAND_HEADER_RE.test(line)) {
      blocks.push(
        <div
          key={`brand-${i}`}
          className="pt-2 first:pt-0 mt-1 first:mt-0 border-t border-slate-200/80 first:border-t-0"
        >
          <span className="inline-block px-2 py-0.5 rounded bg-slate-200/80 text-slate-900 font-bold text-[11px] tracking-tight">
            {line.replace(/:$/, '')}
          </span>
        </div>
      );
      i++;
      continue;
    }

    if (line.startsWith('• ')) {
      const bullets: string[] = [];
      const startIdx = i;
      while (i < lines.length && lines[i].trim().startsWith('• ')) {
        bullets.push(lines[i].trim().slice(2).trim());
        i++;
      }
      const compactGrid = bullets.length >= 4 && bullets.every((b) => b.length <= 65);
      blocks.push(
        <ul
          key={`list-${startIdx}`}
          className={
            compactGrid
              ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 pl-1'
              : 'space-y-0.5 pl-1'
          }
        >
          {bullets.map((b, idx) => (
            <li key={idx} className="flex items-start gap-1.5 leading-snug text-slate-700">
              <span className="text-blue-600 font-bold select-none">•</span>
              <span className="break-words">{b}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (line.endsWith(':') && line.length <= 85) {
      blocks.push(
        <p key={`sub-${i}`} className="font-semibold text-slate-900 pt-1 leading-snug">
          {line}
        </p>
      );
      i++;
      continue;
    }

    blocks.push(
      <p key={`p-${i}`} className="leading-snug text-slate-700 break-words">
        {line}
      </p>
    );
    i++;
  }

  return <div className="space-y-1.5">{blocks}</div>;
}

export function RequirementDetails({ item }: { item: AuditItem }) {
  const companionSections = [
    ['Qué verificar', item.whatToVerify],
    ['Qué mostrar', item.whatToShow],
    ['Cómo auditar', item.howToAudit],
    ['Cómo comprobarlo', item.howToCheck],
    ['Notas internas', item.internalNotes],
  ].filter(([, text]) => Boolean(text)) as Array<[string, string]>;

  return (
    <details className="mt-1.5 text-xs w-full">
      <summary className="cursor-pointer py-1 font-semibold text-blue-700 rounded focus-visible:outline-blue-500 select-none">
        Qué pide este punto
      </summary>
      <div className="mt-1.5 w-full space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/90 p-3 text-slate-700">
        <p className="text-[11px] text-slate-500 border-b border-slate-200/70 pb-1.5">
          {item.chapter} · {item.section}
          {item.isoClause ? ` · ${item.isoClause}` : ''}
        </p>

        {item.description && (
          <section className="space-y-1">
            <h4 className="font-bold text-slate-900 text-[11px] uppercase tracking-wider">
              Descripción del requisito
            </h4>
            <FormattedRequirementText text={item.description} />
          </section>
        )}

        {companionSections.length > 0 && (
          <div
            className={`pt-2 border-t border-slate-200/80 grid grid-cols-1 ${
              companionSections.length > 1 ? 'xl:grid-cols-2' : ''
            } gap-2.5`}
          >
            {companionSections.map(([label, text]) => (
              <section
                key={label}
                className="rounded-lg bg-white border border-slate-200/80 p-2.5 space-y-1"
              >
                <h4 className="font-bold text-slate-900 text-[11px] uppercase tracking-wider">
                  {label}
                </h4>
                <p className="whitespace-pre-wrap break-words leading-snug text-slate-700">
                  {text}
                </p>
              </section>
            ))}
          </div>
        )}
      </div>
    </details>
  );
}

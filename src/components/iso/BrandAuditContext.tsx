import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { BrandAuditReference } from '../../data/lastBrandAuditReference';

export interface BrandAuditHistoryEntry {
  id: string;
  label: string;
  date: string;
  reference?: BrandAuditReference;
}

interface BrandAuditContextProps {
  reference?: BrandAuditReference;
  branch?: string;
  date?: string;
  title?: string;
}

export const BrandAuditContext: React.FC<BrandAuditContextProps> = ({
  reference: ref,
  branch = 'Salta',
  date = '14/08/2026',
  title,
}) => {
  if (!ref || (!ref.note && !ref.deviation)) return null;
  const heading = title || `Auditoría ${branch} (Ref)`;
  return (
    <div
      className={`p-2.5 rounded-lg border text-xs leading-relaxed text-slate-600 space-y-1 break-words ${
        ref.deviation
          ? 'bg-rose-50/40 border-rose-200 border-l-4 border-l-rose-400'
          : 'bg-slate-50 border-slate-200'
      }`}
    >
      <p className="font-bold text-slate-900">
        {heading} <span className="font-normal text-slate-500">· {date}</span>
      </p>
      {ref.note && (
        <p>
          <strong>Observaciones:</strong> {ref.note}
        </p>
      )}
      {ref.deviation && (
        <>
          <p className="text-rose-800">
            <strong>
              {ref.actionStatus === 'Abierto'
                ? 'Desvío abierto:'
                : ref.actionStatus
                ? 'Desvío histórico:'
                : 'Desvío:'}
            </strong>{' '}
            {ref.deviation}
          </p>
          {ref.actionStatus && (
            <p
              className={`font-semibold ${
                ref.actionStatus === 'Abierto' ? 'text-amber-700' : 'text-emerald-700'
              }`}
            >
              Acción correctiva: {ref.actionStatus}
              {ref.actionStatus === 'Abierto' && ref.dueDate ? ` · Vence ${ref.dueDate}` : ''}
            </p>
          )}
          <details>
            <summary className="cursor-pointer font-semibold text-rose-800">
              Acción correctiva · {ref.actionId}
            </summary>
            <div className="pt-1 space-y-1">
              <p>
                <strong>Resultado:</strong> {ref.result}
              </p>
              <p>
                <strong>Alcance del desvío:</strong> {ref.scope}
              </p>
              <p>
                <strong>Plazo informado:</strong> {ref.dueDate} · <strong>Responsable:</strong>{' '}
                {ref.responsible}
              </p>
              <p>{ref.correctiveAction}</p>
            </div>
          </details>
        </>
      )}
    </div>
  );
};

export function BrandAuditHistory({ entries }: { entries: BrandAuditHistoryEntry[] }) {
  const visible = entries.filter(
    (entry): entry is BrandAuditHistoryEntry & { reference: BrandAuditReference } =>
      Boolean(entry.reference && (entry.reference.note || entry.reference.deviation))
  );
  if (!visible.length) return null;

  const deviationsCount = visible.filter((entry) => Boolean(entry.reference.deviation)).length;
  const openDeviationsCount = visible.filter(
    (entry) => Boolean(entry.reference.deviation) && entry.reference.actionStatus === 'Abierto'
  ).length;

  return (
    <details className="mt-2 text-xs group/history">
      <summary className="cursor-pointer list-none inline-flex flex-wrap items-center gap-1.5 py-1 px-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold transition-colors select-none">
        <ChevronRight className="w-3.5 h-3.5 text-slate-400 transition-transform group-open/history:rotate-90" />
        <span>
          Historial de auditorías ({visible.length})
        </span>
        {openDeviationsCount > 0 && (
          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-600 text-white">
            Desvío abierto
          </span>
        )}
        {deviationsCount > 0 && (
          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
            {deviationsCount} {deviationsCount === 1 ? 'desvío' : 'desvíos'}
          </span>
        )}
      </summary>
      <div className="mt-2 space-y-2">
        {visible.map((entry) => (
          <BrandAuditContext
            key={entry.id}
            reference={entry.reference}
            title={entry.label}
            date={entry.date}
          />
        ))}
      </div>
    </details>
  );
}

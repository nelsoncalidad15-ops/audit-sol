import React from 'react';
import {
  FileText,
  FileSpreadsheet,
  Image,
  Globe,
  FolderOpen,
  Presentation,
  ClipboardList,
  Paperclip,
  ExternalLink,
  Download,
} from 'lucide-react';
import { EvidenceLink } from '../types/audit';

export const documentKinds = { procedure: 'Procedimiento', record: 'Registro', other: 'Otra evidencia' };

export function safeDocumentUrl(value: string) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

export function downloadUrl(evidence: EvidenceLink) {
  const url = safeDocumentUrl(evidence.url);
  if (!url) return '';
  const parsed = new URL(url);
  if (parsed.hostname === 'drive.google.com') {
    const id = parsed.pathname.match(/\/file\/d\/([^/]+)/)?.[1] || parsed.searchParams.get('id');
    if (id) return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(id)}`;
  }
  return '';
}

function getDocumentVisual(ev: EvidenceLink) {
  const title = (ev.title || '').toLowerCase();
  const url = (ev.url || '').toLowerCase();

  if (/\.pdf(\?|$)/.test(title) || ev.type === 'pdf') {
    return { Icon: FileText, label: 'PDF', badgeClass: 'bg-rose-50 text-rose-600 border-rose-200' };
  }
  if (/\.(jpe?g|png|webp|gif|bmp|heic)(\?|$)/.test(title) || ev.type === 'photo') {
    return { Icon: Image, label: 'Imagen', badgeClass: 'bg-purple-50 text-purple-600 border-purple-200' };
  }
  if (
    /\.(xlsx?|csv|ods)(\?|$)/.test(title) ||
    url.includes('docs.google.com/spreadsheets') ||
    ev.type === 'sheet'
  ) {
    return { Icon: FileSpreadsheet, label: 'Excel / Planilla', badgeClass: 'bg-emerald-50 text-emerald-600 border-emerald-200' };
  }
  if (/\.(docx?|rtf|odt)(\?|$)/.test(title) || url.includes('docs.google.com/document')) {
    return { Icon: FileText, label: 'Word / Documento', badgeClass: 'bg-blue-50 text-blue-600 border-blue-200' };
  }
  if (/\.(pptx?|odp)(\?|$)/.test(title) || url.includes('docs.google.com/presentation')) {
    return { Icon: Presentation, label: 'Presentación', badgeClass: 'bg-amber-50 text-amber-600 border-amber-200' };
  }
  if (url.includes('docs.google.com/forms') || url.includes('forms.gle')) {
    return { Icon: ClipboardList, label: 'Formulario', badgeClass: 'bg-indigo-50 text-indigo-600 border-indigo-200' };
  }
  if (url.includes('drive.google.com/drive/folders') || ev.type === 'drive') {
    return { Icon: FolderOpen, label: 'Google Drive', badgeClass: 'bg-sky-50 text-sky-600 border-sky-200' };
  }
  if (ev.type === 'web' || (!url.includes('drive.google.com') && !/\.[a-z0-9]{2,5}$/.test(title))) {
    return { Icon: Globe, label: 'Enlace web', badgeClass: 'bg-cyan-50 text-cyan-600 border-cyan-200' };
  }
  return { Icon: Paperclip, label: 'Archivo', badgeClass: 'bg-slate-100 text-slate-600 border-slate-200' };
}

export function DocumentList({ evidences }: { evidences: EvidenceLink[] }) {
  const docs = evidences.filter((ev) => safeDocumentUrl(ev.url));
  if (!docs.length) return <p className="text-xs text-slate-400 py-2">Sin documentos vinculados</p>;
  return (
    <ul className="w-full min-w-0 divide-y divide-slate-100">
      {docs.map((ev) => {
        const { Icon, label, badgeClass } = getDocumentVisual(ev);
        return (
          <li key={ev.id} className="flex items-center gap-2 py-1.5 min-w-0">
            <span
              title={label}
              className={`inline-flex items-center justify-center w-6 h-6 rounded-md border shrink-0 ${badgeClass}`}
            >
              <Icon size={13} />
            </span>
            <div className="flex-1 min-w-0">
              <a
                href={safeDocumentUrl(ev.url)}
                target="_blank"
                rel="noopener noreferrer"
                title={`${ev.title} · ${label} · ${documentKinds[ev.documentKind || (ev.type === 'sop' ? 'procedure' : 'other')]}${ev.revision ? ` · Rev. ${ev.revision}` : ''}`}
                className="block truncate text-xs font-medium text-slate-800 hover:text-blue-700"
              >
                {ev.title}
              </a>
            </div>
            <a
              href={safeDocumentUrl(ev.url)}
              target="_blank"
              rel="noopener noreferrer"
              title={`Abrir ${ev.title}`}
              className="shrink-0 text-blue-700 p-1.5"
              aria-label={`Abrir ${ev.title}`}
            >
              <ExternalLink size={13} />
            </a>
            {downloadUrl(ev) && (
              <a
                href={downloadUrl(ev)}
                target="_blank"
                rel="noopener noreferrer"
                title={`Descargar ${ev.title}`}
                className="shrink-0 text-slate-500 p-1.5"
                aria-label={`Descargar ${ev.title}`}
              >
                <Download size={13} />
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}

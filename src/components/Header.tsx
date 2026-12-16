import React, { useState, useRef, useEffect } from 'react';
import {
  ShieldCheck,
  ArrowLeftRight,
  LockKeyhole,
  LockKeyholeOpen,
  Cloud,
  FileText,
  CheckSquare,
  ClipboardCheck,
  ListTodo,
  FileSpreadsheet,
  FileCode,
  RefreshCw,
  MoreHorizontal,
  ChevronDown,
} from 'lucide-react';

export type IsoActiveTab = 'checklist' | 'audit' | 'tasks';

interface HeaderProps {
  auditTitle: string;
  auditRunLabel: string;
  activeAuditKey: string;
  activeTab: IsoActiveTab;
  onSelectTab: (tab: IsoActiveTab) => void;
  pendingTasksCount: number;
  onChangeAudit: () => void;
  auditClosed: boolean;
  saveState: 'saved' | 'saving' | 'error' | 'syncing';
  onManualSync?: () => void;
  onToggleAuditClosed: () => void;
  onOpenReportModal: () => void;
  onExportJSON: () => void;
  onExportCSV: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  auditTitle,
  auditRunLabel,
  activeAuditKey,
  activeTab,
  onSelectTab,
  pendingTasksCount,
  onChangeAudit,
  auditClosed,
  saveState,
  onManualSync,
  onToggleAuditClosed,
  onOpenReportModal,
  onExportJSON,
  onExportCSV,
}) => {
  const isIso = activeAuditKey === 'iso9001';
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [menuOpen]);

  return (
    <header className="bg-white/95 backdrop-blur-sm text-slate-900 border-b border-slate-200/80 shrink-0 z-30 select-none">
      {/* Primary Top Bar */}
      <div className="h-13 px-4 sm:px-5 flex items-center justify-between gap-3">
        {/* Left: Minimal Branding & Audit Switcher */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-slate-900 flex items-center justify-center text-white shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <span className="text-sm font-bold tracking-tight text-slate-900 hidden sm:inline">
            Audit SOL
          </span>
          <span className="text-slate-300 hidden sm:inline">/</span>
          <button
            type="button"
            onClick={onChangeAudit}
            title="Cambiar sede, año o tipo de auditoría"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer min-w-0"
          >
            <span className="truncate">
              {auditTitle} · <span className="text-slate-500 font-medium">{auditRunLabel}</span>
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          </button>
          {auditClosed && (
            <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
              Cerrada
            </span>
          )}
        </div>

        {/* Center: Clean Segmented Navigation (Desktop) */}
        {isIso && (
          <nav className="hidden md:flex items-center gap-0.5 bg-slate-100/90 p-0.5 rounded-xl border border-slate-200/70">
            <button
              type="button"
              onClick={() => onSelectTab('checklist')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'checklist'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>Checklist ISO</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('audit')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'audit'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>Modo Auditor</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('tasks')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'tasks'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ListTodo className="w-3.5 h-3.5" />
              <span>Pendientes</span>
              {pendingTasksCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                  {pendingTasksCount}
                </span>
              )}
            </button>
          </nav>
        )}

        {/* Right: Sync Status + Dossier + Overflow Menu */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Minimal Sync Pill */}
          <button
            type="button"
            onClick={onManualSync}
            disabled={saveState === 'syncing' || saveState === 'saving'}
            title="Sincronizar con Google Sheets"
            className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {saveState === 'syncing' ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 text-blue-600 animate-spin" />
                <span className="hidden sm:inline text-blue-600">Sincronizando</span>
              </>
            ) : saveState === 'saving' ? (
              <>
                <Cloud className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
                <span className="hidden sm:inline text-blue-600">Guardando</span>
              </>
            ) : saveState === 'error' ? (
              <>
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span className="hidden sm:inline text-rose-600 font-semibold">Reintentar</span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="hidden sm:inline text-slate-500">Al día</span>
              </>
            )}
          </button>

          {/* Dossier Primary Action */}
          <button
            type="button"
            onClick={onOpenReportModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-colors cursor-pointer"
            title="Generar informe / Dossier oficial de auditoría"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Dossier</span>
          </button>

          {/* Overflow Actions Menu */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Más acciones"
              aria-expanded={menuOpen}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Más acciones"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onExportCSV();
                  }}
                  className="w-full text-left px-3 py-2 text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Exportar CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onExportJSON();
                  }}
                  className="w-full text-left px-3 py-2 text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                >
                  <FileCode className="w-3.5 h-3.5 text-blue-600" />
                  <span>Exportar JSON</span>
                </button>
                <div className="my-1 border-t border-slate-100" />
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onToggleAuditClosed();
                  }}
                  className="w-full text-left px-3 py-2 text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                >
                  {auditClosed ? (
                    <LockKeyholeOpen className="w-3.5 h-3.5 text-amber-600" />
                  ) : (
                    <LockKeyhole className="w-3.5 h-3.5 text-slate-500" />
                  )}
                  <span>{auditClosed ? 'Reabrir auditoría' : 'Cerrar auditoría'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onChangeAudit();
                  }}
                  className="w-full text-left px-3 py-2 text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5 text-slate-500" />
                  <span>Cambiar auditoría</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Tab Navigation Bar */}
      {isIso && (
        <div className="md:hidden flex items-center justify-around border-t border-slate-200/80 bg-slate-50/70 px-2 py-1 text-xs">
          <button
            type="button"
            onClick={() => onSelectTab('checklist')}
            className={`flex items-center gap-1 py-1 px-2.5 rounded-lg font-semibold ${
              activeTab === 'checklist' ? 'text-slate-900 bg-white shadow-xs' : 'text-slate-500'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>Checklist</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('audit')}
            className={`flex items-center gap-1 py-1 px-2.5 rounded-lg font-semibold ${
              activeTab === 'audit' ? 'text-slate-900 bg-white shadow-xs' : 'text-slate-500'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>Auditar</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('tasks')}
            className={`flex items-center gap-1 py-1 px-2.5 rounded-lg font-semibold ${
              activeTab === 'tasks' ? 'text-slate-900 bg-white shadow-xs' : 'text-slate-500'
            }`}
          >
            <ListTodo className="w-3.5 h-3.5" />
            <span>Tareas</span>
            {pendingTasksCount > 0 && (
              <span className="ml-0.5 px-1 rounded-full text-[9px] font-bold bg-amber-100 text-amber-800">
                {pendingTasksCount}
              </span>
            )}
          </button>
        </div>
      )}
    </header>
  );
};

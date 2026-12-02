'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

export type AdminRecordStatus =
  | 'pending'
  | 'reviewing'
  | 'approved'
  | 'rejected'
  | 'active'
  | 'suspended'
  | 'open'
  | 'inProgress'
  | 'resolved'
  | 'paid'
  | 'refunded'
  | 'published'
  | 'closed';

export type AdminRecord = {
  id: string;
  primary: string;
  secondary: string;
  date: string;
  status: AdminRecordStatus;
  details: string[];
};

type AdminRecordTableProps = {
  rows: AdminRecord[];
  searchPlaceholder: string;
  filterLabel: string;
  allLabel: string;
  viewLabel: string;
  closeLabel: string;
  emptyTitle: string;
  emptyDescription: string;
  columns: { primary: string; secondary: string; date: string; status: string; action: string };
  statusLabels: Record<AdminRecordStatus, string>;
  detailTitle: string;
  locale: string;
};

const statusStyles: Record<AdminRecordStatus, string> = {
  pending: 'bg-amber-50 text-amber-800 ring-amber-200',
  reviewing: 'bg-sky-50 text-sky-800 ring-sky-200',
  approved: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  rejected: 'bg-rose-50 text-rose-800 ring-rose-200',
  active: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  suspended: 'bg-slate-100 text-slate-700 ring-slate-200',
  open: 'bg-amber-50 text-amber-800 ring-amber-200',
  inProgress: 'bg-sky-50 text-sky-800 ring-sky-200',
  resolved: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  paid: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  refunded: 'bg-violet-50 text-violet-800 ring-violet-200',
  published: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  closed: 'bg-slate-100 text-slate-700 ring-slate-200',
};

export function AdminRecordTable({
  rows,
  searchPlaceholder,
  filterLabel,
  allLabel,
  viewLabel,
  closeLabel,
  emptyTitle,
  emptyDescription,
  columns,
  statusLabels,
  detailTitle,
  locale,
}: AdminRecordTableProps) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<AdminRecord | null>(null);
  const detailTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLElement | null>(null);

  const numberFormatter = new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-US');
  const availableStatuses = Array.from(new Set(rows.map((row) => row.status)));

  useEffect(() => {
    if (!selected) return;
    const trigger = detailTriggerRef.current;
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleEscape);
      trigger?.focus();
    };
  }, [selected]);

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return rows.filter((row) => {
      const matchesStatus = statusFilter === 'all' || row.status === statusFilter;
      const searchable = [row.id, row.primary, row.secondary, row.date, ...row.details]
        .join(' ')
        .toLocaleLowerCase();
      return matchesStatus && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [query, rows, statusFilter]);

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
      <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <label className="relative block min-w-0 flex-1 sm:max-w-md">
          <span className="sr-only">{searchPlaceholder}</span>
          <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            className="min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-50"
          />
        </label>
        <label className="flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 sm:min-w-[190px]">
          <SlidersHorizontal size={16} className="shrink-0 text-slate-500" />
          <span className="shrink-0 text-xs font-bold text-slate-500">{filterLabel}</span>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm font-bold text-brand-950 outline-none"
          >
            <option value="all">{allLabel}</option>
            {availableStatuses.map((value) => (
              <option key={value} value={value}>{statusLabels[value]}</option>
            ))}
          </select>
        </label>
      </div>

      {filteredRows.length === 0 ? (
        <div className="px-5 py-14 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700"><Search size={22} /></span>
          <h3 className="mt-4 text-base font-extrabold text-brand-950">{emptyTitle}</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">{emptyDescription}</p>
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead className="bg-slate-50 text-xs font-extrabold text-slate-500">
                <tr>
                  <th className="px-5 py-4">{columns.primary}</th>
                  <th className="px-5 py-4">{columns.secondary}</th>
                  <th className="px-5 py-4">{columns.date}</th>
                  <th className="px-5 py-4">{columns.status}</th>
                  <th className="px-5 py-4 text-right">{columns.action}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((row) => (
                  <tr key={row.id} className="transition hover:bg-[#fbfdfb]">
                    <td className="px-5 py-4">
                      <p className="text-sm font-extrabold text-brand-950">{row.primary}</p>
                      <p className="mt-1 text-xs text-slate-400">{row.id}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">{row.secondary}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{row.date}</td>
                    <td className="px-5 py-4"><StatusPill status={row.status} label={statusLabels[row.status]} /></td>
                    <td className="px-5 py-4 text-right">
                      <button type="button" onClick={(event) => { detailTriggerRef.current = event.currentTarget; setSelected(row); }} className="min-h-10 rounded-lg px-3 text-sm font-extrabold text-brand-700 transition hover:bg-brand-50">{viewLabel}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-3 p-3 md:hidden">
            {filteredRows.map((row) => (
              <article key={row.id} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="break-words text-sm font-extrabold text-brand-950">{row.primary}</p>
                    <p className="mt-1 text-xs text-slate-400">{row.id}</p>
                  </div>
                  <StatusPill status={row.status} label={statusLabels[row.status]} />
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{row.secondary}</p>
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                  <span className="text-xs font-semibold text-slate-500">{row.date}</span>
                  <button type="button" onClick={(event) => { detailTriggerRef.current = event.currentTarget; setSelected(row); }} className="min-h-10 rounded-lg px-3 text-sm font-extrabold text-brand-700 hover:bg-brand-50">{viewLabel}</button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      <div className="border-t border-slate-100 px-4 py-3 text-xs text-slate-500 sm:px-5">
        {numberFormatter.format(filteredRows.length)} / {numberFormatter.format(rows.length)}
      </div>

      {selected ? (
        <div className="fixed inset-0 z-[110] flex items-end justify-center p-0 sm:items-center sm:p-5">
          <button type="button" tabIndex={-1} aria-label={closeLabel} onClick={() => setSelected(null)} className="absolute inset-0 h-full w-full bg-slate-950/45" />
          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-record-detail-title"
            onKeyDown={(event) => {
              if (event.key !== 'Tab' || !dialogRef.current) return;
              const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
                'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
              );
              const first = focusable[0];
              const last = focusable[focusable.length - 1];
              if (!first || !last) return;
              if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
              }
            }}
            className="relative z-10 max-h-[88dvh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:max-w-xl sm:rounded-3xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand-600">{detailTitle}</p>
                <h2 id="admin-record-detail-title" className="mt-2 break-words text-xl font-extrabold text-brand-950">{selected.primary}</h2>
                <p className="mt-1 text-sm text-slate-500">{selected.id}</p>
              </div>
              <button ref={closeButtonRef} type="button" onClick={() => setSelected(null)} aria-label={closeLabel} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"><X size={19} /></button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <StatusPill status={selected.status} label={statusLabels[selected.status]} />
              <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600">{selected.date}</span>
            </div>
            <p className="mt-5 rounded-xl bg-slate-50 p-4 text-sm font-semibold leading-7 text-slate-700">{selected.secondary}</p>
            <ul className="mt-4 space-y-3">
              {selected.details.map((detail, index) => (
                <li key={`${selected.id}-${index}`} className="flex gap-3 text-sm leading-6 text-slate-600">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />{detail}
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => setSelected(null)} className="button-primary mt-7 w-full justify-center">{closeLabel}</button>
          </section>
        </div>
      ) : null}
    </section>
  );
}

function StatusPill({ status, label }: { status: AdminRecordStatus; label: string }) {
  return <span className={`inline-flex max-w-full items-center rounded-full px-2.5 py-1.5 text-[11px] font-extrabold ring-1 ring-inset ${statusStyles[status]}`}>{label}</span>;
}

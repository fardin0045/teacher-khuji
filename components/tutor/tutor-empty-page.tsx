import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { TutorShell, type TutorNavKey } from '@/components/tutor/tutor-shell';

type TutorEmptyPageProps = {
  activeKey: TutorNavKey;
  title: string;
  description: string;
  emptyTitle: string;
  emptyDescription: string;
  actionLabel?: string;
  actionHref?: string;
  icon: ReactNode;
  note: string;
};

export function TutorEmptyPage({
  activeKey,
  title,
  description,
  emptyTitle,
  emptyDescription,
  actionLabel,
  actionHref,
  icon,
  note,
}: TutorEmptyPageProps) {
  return (
    <TutorShell activeKey={activeKey} title={title} description={description}>
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-8">
        <div className="mx-auto max-w-2xl py-5 text-center sm:py-9">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            {icon}
          </span>
          <h2 className="mt-5 text-xl font-extrabold leading-[1.45] text-brand-950 sm:text-2xl">{emptyTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">{emptyDescription}</p>
          {actionLabel && actionHref && (
            <Link href={actionHref} className="button-primary mt-6 min-h-12 px-6">
              {actionLabel} <ArrowRight size={17} />
            </Link>
          )}
        </div>
        <div className="border-t border-slate-100 pt-4 text-xs leading-6 text-slate-500">{note}</div>
      </section>
    </TutorShell>
  );
}

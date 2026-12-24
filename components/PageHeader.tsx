import { ReactNode } from 'react';

export default function PageHeader({
  eyebrow, title, highlight, sub, action,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  sub?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title">
          {title} {highlight && <span className="text-[#FF6B35]">{highlight}</span>}
        </h1>
        {sub && <p className="page-sub">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

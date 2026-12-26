import type { ReactNode } from "react";

interface PageHeadingProps {
  title: string;
  lead?: ReactNode;
  actions?: ReactNode;
}

export function PageHeading({ title, lead, actions }: PageHeadingProps) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <title>{`${title} - Чебрець`}</title>
      <div className="min-w-0">
        <h1 className="text-5xl sm:text-6xl">{title}</h1>
        {lead !== undefined && <p className="mt-2 max-w-prose text-lg text-muted">{lead}</p>}
      </div>
      {actions}
    </header>
  );
}

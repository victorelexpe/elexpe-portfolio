import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  intro?: ReactNode;
  before?: ReactNode;
  children?: ReactNode;
};

// The blue band every inner page opens with.
export const PageHeader = ({ title, intro, before, children }: PageHeaderProps) => (
  <header className="bg-signal">
    <div className="shell pb-14 pt-10 sm:pb-20 sm:pt-16">
      {before ? <div className="mb-8 text-meta">{before}</div> : null}
      <h1 className="display max-w-[20ch] text-page-title">{title}</h1>
      {intro ? <div className="mt-6 max-w-2xl text-lead">{intro}</div> : null}
      {children}
    </div>
  </header>
);

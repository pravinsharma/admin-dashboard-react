import React from 'react';

interface PageProps {
  title: string;
  description?: string;
}

export const TrufflPageLayout = ({ title, description, children }: React.PropsWithChildren<PageProps>) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-normal text-white">{title}</h1>
        {description && <p className="text-sm text-truffl-text-dim mt-1">{description}</p>}
      </div>
      <div className="bg-truffl-card rounded-[2rem] p-8 border border-white/5 min-h-[400px]">
        {children}
      </div>
    </div>
  );
};

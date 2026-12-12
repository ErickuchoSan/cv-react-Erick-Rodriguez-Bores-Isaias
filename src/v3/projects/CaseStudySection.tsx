import type { ReactNode } from 'react';

export function CaseStudySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ padding: '28px 0', borderTop: '1px solid var(--line)' }}>
      <h3 style={{ fontSize: 19, fontWeight: 600, margin: '0 0 14px' }}>{title}</h3>
      {children}
    </section>
  );
}

import { useReveal } from './hooks';
import type { CV } from '../data/model';

/** Principles per domain as bars scaled to the largest one. Each row's text carries its number. */
export function DomainChart({ domains, label }: { domains: CV['claude']['framework']['domains']; label: string }) {
  const [ref, shown] = useReveal<HTMLUListElement>(null);
  const max = Math.max(...domains.map((d) => d.count));
  return (
    <ul ref={ref} aria-label={label} className="domain-chart">
      {domains.map((d, i) => (
        <li key={d.ids}>
          <span>{d.name} <small>{d.ids}</small></span>
          <span className="domain-count">{d.count}</span>
          <span aria-hidden="true" className="bar" style={{
            background: 'var(--accent)',
            transform: `scaleX(${shown ? d.count / max : 0})`,
            transitionDelay: `${i * 40}ms`,
          }} />
        </li>
      ))}
    </ul>
  );
}

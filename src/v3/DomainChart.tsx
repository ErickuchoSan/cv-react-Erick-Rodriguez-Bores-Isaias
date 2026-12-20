import { useGrow } from './hooks';
import type { CV } from '../data/model';

type Domain = CV['claude']['framework']['domains'][number];

/** Principles per domain as bars scaled to the largest one. Each row's text carries its number. */
export function DomainChart({ domains, label }: { domains: Domain[]; label: string }) {
  const max = Math.max(...domains.map((d) => d.count));
  return (
    <ul aria-label={label} className="domain-chart">
      {domains.map((d) => <DomainRow key={d.ids} domain={d} max={max} />)}
    </ul>
  );
}

function DomainRow({ domain: d, max }: { domain: Domain; max: number }) {
  const [ref, grown] = useGrow<HTMLLIElement>();
  return (
    <li ref={ref}>
      <span>{d.name} <small>{d.ids}</small></span>
      <span className="domain-count">{d.count}</span>
      <span aria-hidden="true" className="bar" style={{
        background: 'var(--accent)',
        transform: `scaleX(${grown ? d.count / max : 0})`,
      }} />
    </li>
  );
}

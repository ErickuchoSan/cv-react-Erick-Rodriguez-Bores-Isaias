import { useGrow } from '../hooks';
import type { Comparison } from '../../data/model';

interface Labels {
  before: string;
  after: string;
}

/** Measured changes as two bars to scale. The "after" bar starts at the "before" size and goes to its own. */
export function BeforeAfter({ items, labels }: { items: readonly Comparison[]; labels: Labels }) {
  return (
    <ul className="before-after">
      {items.map((item) => <ComparisonRow key={item.label} item={item} labels={labels} />)}
    </ul>
  );
}

function ComparisonRow({ item: { label, before, after }, labels }: { item: Comparison; labels: Labels }) {
  const [ref, grown] = useGrow<HTMLLIElement>();
  const max = Math.max(before.value, after.value);
  return (
    <li ref={ref}>
      <h4>{label}</h4>
      <p>
        <span>{labels.before}</span>
        <span aria-hidden="true" className="bar" style={{ background: 'var(--fg-dim)', transform: `scaleX(${before.value / max})` }} />
        <span className="before-after-value">{before.text}</span>
      </p>
      <p>
        <span>{labels.after}</span>
        <span aria-hidden="true" className="bar" style={{
          background: 'var(--accent)',
          transform: `scaleX(${(grown ? after : before).value / max})`,
          transitionDelay: '250ms',
        }} />
        <strong className="before-after-value">{after.text}</strong>
      </p>
    </li>
  );
}

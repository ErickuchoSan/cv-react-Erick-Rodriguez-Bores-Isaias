import { useReveal } from '../hooks';
import type { Comparison } from '../../data/model';

interface Props {
  items: readonly Comparison[];
  labels: { before: string; after: string };
}

/** Measured changes as two bars to scale. The "after" bar starts at the "before" size and goes to its own. */
export function BeforeAfter({ items, labels }: Props) {
  const [ref, shown] = useReveal<HTMLUListElement>(null);
  return (
    <ul ref={ref} className="before-after">
      {items.map(({ label, before, after }, i) => {
        const max = Math.max(before.value, after.value);
        return (
          <li key={label}>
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
                transform: `scaleX(${(shown ? after : before).value / max})`,
                transitionDelay: `${250 + i * 120}ms`,
              }} />
              <strong className="before-after-value">{after.text}</strong>
            </p>
          </li>
        );
      })}
    </ul>
  );
}

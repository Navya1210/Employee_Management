import { useState } from 'react';

export default function CounterPage() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <div className="page-heading"><span className="eyebrow">A SMALL MOMENT OF FUN</span><h1>The little <span>counter.</span></h1><p>One click at a time. This number lives in your browser and resets when you leave.</p></div>
      <div className="panel counter-panel">
        <span className="eyebrow">YOUR COUNT</span><div className={`counter-value${count < 0 ? ' negative' : ''}`} aria-live="polite">{count}</div>
        <div className="counter-controls"><button className="button button-outline counter-button" onClick={() => setCount((value) => value - 1)} aria-label="Decrement counter">−</button><button className="button button-primary counter-button" onClick={() => setCount((value) => value + 1)}>Increment <span>＋</span></button></div>
        <button className="text-link counter-reset" onClick={() => setCount(0)}>Reset counter <span>↺</span></button>
      </div>
    </section>
  );
}

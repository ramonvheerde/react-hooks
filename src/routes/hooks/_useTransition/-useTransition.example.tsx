import { useMemo, useState, useTransition } from 'react';
import { CollapsibleReadme } from '../_useState/-CollapsibleReadme';
import useTransitionReadme from './README.md?raw';

export function UseTransitionExample() {
  const [isPending, startTransition] = useTransition();
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [useTransitions, setUseTransitions] = useState(true);

  const items = useMemo(() => {
    // Simuleer een grote dataset (stabiel via useMemo)
    return Array.from({ length: 50_000 }, (_, i) => `Item ${i + 1}`);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;

    // Simuleer een relatief “zware” berekening
    const result = items.filter((x) => x.toLowerCase().includes(q));
    let checksum = 0;
    for (const x of result) checksum += x.length;
    // Extra CPU werk zodat je het effect beter voelt
    for (let i = 0; i < 2_000_000; i++) checksum = (checksum * 33 + i) % 1_000_003;
    void checksum;

    return result;
  }, [items, query]);

  function onChange(nextValue: string) {
    // Urgent: input blijft direct responsief
    setInput(nextValue);

    if (!useTransitions) {
      // Zonder useTransition: alles is urgent (kan typen blokkeren)
      setTimeout(() => setQuery(nextValue), 400);
      return;
    }

    // Met useTransition: dure re-render/filter mag op de achtergrond
    startTransition(async () => {
      await new Promise((r) => setTimeout(r, 400));
      // State-updates ná een await moeten opnieuw in startTransition
      startTransition(() => setQuery(nextValue));
    });
  }

  return (
    <>
      <CollapsibleReadme useStateReadme={useTransitionReadme} />
      <label>
        <input
          type="checkbox"
          checked={useTransitions}
          onChange={(e) => setUseTransitions(e.target.checked)}
        />{' '}
        Gebruik useTransition
      </label>

      <label>
        Zoek
        <input
          value={input}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type om te filteren…"
        />
      </label>

      <p>
        Status: {isPending ? 'Bezig met filteren…' : 'Klaar'}{' '}
        {!useTransitions ? '(zonder transition)' : '(met transition)'}
      </p>
      <p>Input (urgent): "{input}"</p>
      <p>Query (non-urgent): "{query}"</p>
      <p>
        Resultaten: {filtered.length} {query ? `(voor "${query}")` : ''}
      </p>

      <ul>
        {filtered.slice(0, 50).map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </>
  );
}
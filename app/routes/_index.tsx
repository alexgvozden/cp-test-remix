import { useState } from "react";
import { tipAt, tips } from "~/tips";

export default function Index() {
  const [index, setIndex] = useState(0);
  const shown = tipAt(index);
  const atLastTip = index >= tips.length - 1;

  function next() {
    setIndex((current) => Math.min(current + 1, tips.length - 1));
  }

  return (
    <main>
      <h1>Trip tips</h1>
      <p>Small tips for a short trip, one at a time.</p>
      <p>{shown}</p>
      <button onClick={next} disabled={atLastTip}>
        Next tip
      </button>
    </main>
  );
}

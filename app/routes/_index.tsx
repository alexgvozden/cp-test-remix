import { useState } from "react";
import { tipAt } from "~/tips";

export default function Index() {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(tipAt(0));

  function next() {
    setIndex(index + 1);
    setShown(tipAt(index + 1));
  }

  return (
    <main>
      <h1>Trip tips</h1>
      <p>Small tips for a short trip, one at a time.</p>
      <p>{shown}</p>
      <button onClick={next}>Next tip</button>
    </main>
  );
}

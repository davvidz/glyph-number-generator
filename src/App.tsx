import { useState } from "react";
import { NumberInput } from "./components/NumberInput/NumberInput";
import { GlyphSequence } from "./components/GlyphSequence/GlyphSequence";
import { numberToGlyphs } from "./utils/numberToGlyphs";
import "./index.css";

function App() {
  const [glyphs, setGlyphs] = useState<number[]>([]);

  const handleSubmit = (value: number) => {
    const result = numberToGlyphs(value);
    setGlyphs(result);
  };

  return (
    <div className="page">
      <div className="app">
        <header className="app-header">
          <h1>Glyph Number Generator</h1>
          <p>Convert decimal numbers into glyph representation</p>
        </header>

        <main className="app-content">
          <NumberInput onSubmit={handleSubmit} />

          <GlyphSequence glyphs={glyphs} />
        </main>
      </div>
    </div>
  );
}

export default App;

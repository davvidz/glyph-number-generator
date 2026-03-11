import { useRef } from "react";
import { glyphMap } from "../../glyphs/glyphMap";
import "./GlyphSequence.css";

type Props = {
  glyphs: number[];
};

export function GlyphSequence({ glyphs }: Props) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  if (!glyphs.length) {
    return (
      <section className="glyph-section">
        <h2 className="section-title">Generated glyph</h2>
        <div className="glyph-placeholder">
          Enter a number to generate glyph
        </div>
      </section>
    );
  }

  const glyphSize = 60;


  const mergedLines = glyphs.flatMap((value) => glyphMap[value] ?? []);

  const handleDownload = () => {
    const svg = svgRef.current;
    if (!svg) return;

    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "glyph.svg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="glyph-section">
      <h2 className="section-title">Generated glyph</h2>

      <div className="glyph-output">
        <svg
          ref={svgRef}
          width={glyphSize}
          height={glyphSize}
          viewBox={`0 0 ${glyphSize} ${glyphSize}`}
        >
          {mergedLines.map((l, index) => (
            <line
              key={index}
              x1={l.x1}
              y1={l.y1}
              x2={l.x2}
              y2={l.y2}
              stroke="#111"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
        </svg>

        <button
          type="button"
          className="download-button"
          onClick={handleDownload}
        >
          Download SVG
        </button>
      </div>
    </section>
  );
}

# Glyph Number Generator

Simple React application that converts decimal numbers into their glyph representation.

The glyph system represents numbers using a custom set of line-based symbols.

## Features

* input natural number **N (1–9999)**
* convert number into glyph representation
* render result as **SVG**
* possibility to **download generated SVG**

## Tech stack

* React
* TypeScript
* Vite
* SVG

## Running the project

Install dependencies:

npm install

Run development server:

npm run dev

Then open:

http://localhost:5173

## How it works

The input number is decomposed into positional values.

Example:

1234 → [1000, 200, 30, 4]

Each value corresponds to a glyph defined in `glyphMap`.

Glyphs are rendered as SVG line segments and composed into a single SVG image.



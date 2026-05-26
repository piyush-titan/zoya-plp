# Copilot Instructions — Zoya Web Revamp

## Project Overview
Vanilla HTML, CSS, and JavaScript project implementing the Zoya PLP (Product Listing Page)
from the Figma design file: https://www.figma.com/design/V37OtiiFMt2JgD2OmmhnL1/Zoya-Web-Revamp---Client-Export-access

---

## Figma MCP — Required Workflow (never skip steps)

When implementing any Figma design, ALWAYS follow this exact sequence:

1. Run `get_design_context` on the provided Figma node URL to fetch structured layout, spacing, typography, and component data.
2. If the response is too large or truncated, run `get_metadata` first to get the node map, then re-fetch only the required nodes with `get_design_context`.
3. Run `get_screenshot` on the same node to get a visual reference of exactly what must be built.
4. Download any image or SVG assets returned by the MCP server before starting implementation.
5. Only after completing steps 1–4, begin writing HTML and CSS.
6. Validate the finished implementation visually against the Figma screenshot before marking a task complete.

---

## Design Tokens — Strict Rules

- ALL colors, font sizes, spacing, border-radius, and shadow values MUST use CSS custom properties from `css/tokens.css`.
- NEVER hardcode hex values, px values, or font names directly in component CSS. Always reference a token.
- If a Figma value does not have a matching token, add the token to `css/tokens.css` first, then use it.
- Token naming convention: `--category-variant` e.g. `--color-primary`, `--spacing-4`, `--font-size-lg`.

---

## Asset Handling — Critical Rules

- The Figma MCP server provides an assets endpoint that serves images and SVGs via a localhost URL.
- If the Figma MCP server returns a `localhost` source for an image or SVG, use that URL directly in the HTML/CSS — do NOT replace it with a placeholder or download path.
- Do NOT import or add new icon packages. All icons and assets are provided by the Figma MCP payload.
- Do NOT create placeholder divs or grey boxes if a real asset localhost URL is provided.

---

## Component Conventions

- Each UI component lives in `components/` as a standalone `.html` snippet and a matching `.css` file.
- Component CSS class names use BEM: `.block__element--modifier`.
- No inline styles unless absolutely necessary (e.g. dynamic JS-driven values).
- Reuse existing components instead of duplicating markup or styles.

---

## Accuracy Standard

- Strive for 1:1 visual parity with the Figma design.
- When Figma specifies exact pixel measurements, replicate them using the closest token or add a new token — never approximate.
- Auto Layout in Figma maps to CSS Flexbox or Grid — use the correct one based on axis direction.
- Figma "gap" → CSS `gap`, Figma "padding" → CSS `padding`, Figma "fill" → CSS `background`.
- After implementation, compare the rendered output side-by-side with the Figma screenshot and list any visual differences before finishing.

---

## What NOT to do

- Do not refactor existing files unless the user explicitly asks.
- Do not add JavaScript frameworks or npm packages without asking.
- Do not create new token names without following the naming convention above.
- Do not use `!important` in CSS.

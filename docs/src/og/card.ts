import { html } from "void/html";

/** TeX Gyre Heros: a Helvetica design, subset to the glyphs the card uses. */
export const FONT_FAMILY = "TeX Gyre Heros";

export const card = html`<div
  style="height: 100%; padding-left: 80px; display: flex; flex-direction: column; justify-content: center; background: #0a0a0a; color: #ffffff; font-kerning: normal"
>
  <p style="margin: 0; font-size: 47px; line-height: 1; letter-spacing: 0.6px; color: #7a7a7a">
    naitokosuke /
  </p>
  <h1 style="margin: 9px 0 0; font-size: 141px; font-weight: 400; line-height: 1">
    vscode-settings
  </h1>
  <p style="margin: 43px 0 0; font-size: 42px; line-height: 1; font-style: italic; color: #8a8a8a">
    Every setting, documented.
  </p>
</div>`;

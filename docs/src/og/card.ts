import { html } from "void/html";

/**
 * "VscodeSettingsOG" is TeX Gyre Heros (a Helvetica design, GUST Font License),
 * subset to the glyphs below and renamed as the license requests for modified versions.
 */
export const FONT_FAMILY = "VscodeSettingsOG";

const line = "position: absolute; left: 80px; margin: 0; line-height: 1; white-space: nowrap";

export const card = html`<div
  style="position: relative; height: 100%; background: #0a0a0a; color: #ffffff; font-kerning: normal"
>
  <p style="${line}; top: 174px; font-size: 45px; letter-spacing: 1.67px; color: #7a7a7a">
    naitokosuke /
  </p>
  <h1 style="${line}; top: 229px; font-size: 137px; font-weight: 400; letter-spacing: 1.9px">
    vscode-settings
  </h1>
  <p
    style="${line}; top: 413px; font-size: 42px; letter-spacing: 0.24px; font-style: italic; color: #8a8a8a"
  >
    Every setting, documented.
  </p>
</div>`;

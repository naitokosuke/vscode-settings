import { OgImageResponse } from "void/image";
import { card, FONT_FAMILY } from "../og/card.ts";
import italic from "../og/vscode-settings-og-italic.woff2?inline";
import regular from "../og/vscode-settings-og-regular.woff2?inline";

/** `?inline` yields a base64 data URL; Browser Run wants the raw bytes. */
const bytes = (dataUrl: string) =>
  Uint8Array.from(atob(dataUrl.slice(dataUrl.indexOf(",") + 1)), (c) => c.charCodeAt(0));

export const GET = () =>
  new OgImageResponse(card, {
    font: FONT_FAMILY,
    fonts: [
      { name: FONT_FAMILY, data: bytes(regular), weight: 400, style: "normal" },
      { name: FONT_FAMILY, data: bytes(italic), weight: 400, style: "italic" },
    ],
  });

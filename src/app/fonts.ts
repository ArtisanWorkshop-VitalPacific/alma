import localFont from "next/font/local";

/**
 * DM Sans: body copy, navigation, buttons and interface. Headlines use the
 * serif, in the editorial pairing of a statement face over a quiet sans.
 */
export const dmSans = localFont({
  src: "../fonts/DMSans-opsz.woff2",
  variable: "--font-dm-sans",
  weight: "100 1000",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Arial",
});

/**
 * Newsreader: hero and section headlines, the wordmark, and large numerals.
 * Always set at weight 400, so the serif carries the statement without bold.
 */
export const newsreader = localFont({
  src: "../fonts/Newsreader-opsz.woff2",
  variable: "--font-newsreader",
  weight: "200 800",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

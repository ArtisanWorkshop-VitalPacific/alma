import localFont from "next/font/local";

/**
 * Inter stands in for Harvey Sans, which is a proprietary cut of ABC Diatype.
 * Inter is a neo-grotesk under the SIL Open Font License.
 */
export const inter = localFont({
  src: "../fonts/InterVariable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Arial",
});

/**
 * Instrument Serif stands in for Harvey Serif, a proprietary display face
 * in the high-contrast editorial tradition of TWK Ghost. Instrument Serif
 * is licensed under the SIL Open Font License. Headlines stay at weight 400.
 */
export const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/InstrumentSerif-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/InstrumentSerif-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

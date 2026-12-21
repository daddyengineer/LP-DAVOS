/** Token names that match CSS custom properties in `src/styles/tokens.css`. */
export const tokens = {
  color: {
    navy: "var(--color-navy)",
    accent: "var(--color-accent)",
    ink: "var(--color-ink)",
    text: "var(--color-text)",
    textBody: "var(--color-text-body)",
    textMuted: "var(--color-text-muted)",
    white: "var(--color-white)",
    surface: "var(--color-surface)",
    surfaceMuted: "var(--color-surface-muted)",
    surfaceFacts: "var(--color-surface-facts)",
    border: "var(--color-border)",
  },
  layout: {
    frameMobile: "var(--frame-mobile)",
    frameDesktop: "var(--frame-desktop)",
    contentMax: "var(--content-max)",
    pageGutter: "var(--page-gutter)",
  },
  figma: {
    fileKey: "A7jOnbSHG82LPFiUBH9zYx",
    desktopFrame: "131:230",
    mobileFrame: "141:242",
  },
} as const;

export type Tokens = typeof tokens;

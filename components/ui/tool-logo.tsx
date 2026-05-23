export type ToolLogoName =
  | "gmail" | "monday" | "planswift" | "sheets"
  | "drive" | "excel" | "sage" | "command-center"
  | "eledo" | "workforms";

interface ToolLogoProps {
  name: ToolLogoName;
  size?: number;
}

export const brandColors: Record<ToolLogoName, string> = {
  gmail:            "#EA4335",
  monday:           "#FF3D57",
  planswift:        "#E05A1B",
  sheets:           "#34A853",
  drive:            "#4285F4",
  excel:            "#217346",
  sage:             "#00B050",
  "command-center": "#6366F1",
  eledo:            "#0EA5E9",
  workforms:        "#F59E0B",
};

/* ── Gmail ───────────────────────────────────────────────── */
function GmailIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <path fill="#EA4335" d="M6 8h36a2 2 0 0 1 2 2v3.5L24 28 4 13.5V10a2 2 0 0 1 2-2z"/>
      <path fill="#FBBC04" d="M4 13.5V38a2 2 0 0 0 2 2h8V22.5L4 13.5z"/>
      <path fill="#34A853" d="M44 13.5V38a2 2 0 0 1-2 2h-8V22.5l10-9z"/>
      <path fill="#C5221F" d="M14 40h20V22.5L24 28 14 22.5V40z"/>
      <path fill="#4285F4" d="M4 13.5l10 9V22.5L24 28l10-5.5v0.5l10-9L24 28 4 13.5z" opacity="0"/>
    </svg>
  );
}

/* ── Monday.com ──────────────────────────────────────────── */
function MondayIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 20">
      <ellipse cx="6" cy="10" rx="6" ry="6" fill="#FF3D57"/>
      <ellipse cx="20" cy="10" rx="6" ry="6" fill="#FFCB00"/>
      <ellipse cx="34" cy="10" rx="6" ry="6" fill="#00CA72"/>
    </svg>
  );
}

/* ── Google Sheets ───────────────────────────────────────── */
function SheetsIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <path fill="#43A047" d="M29 3H11a2 2 0 0 0-2 2v38a2 2 0 0 0 2 2h26a2 2 0 0 0 2-2V13L29 3z"/>
      <path fill="#1B5E20" d="M29 3v10h10L29 3z"/>
      <path fill="#fff" d="M14 22h20v2H14zm0 5h20v2H14zm0 5h13v2H14z"/>
    </svg>
  );
}

/* ── Google Drive ────────────────────────────────────────── */
function DriveIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 87.3 78">
      <path fill="#0066DA" d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3L27.5 53H0c0 1.55.4 3.1 1.2 4.5z"/>
      <path fill="#00AC47" d="M43.65 25L29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3L1.2 48.5A9 9 0 0 0 0 53h27.5z"/>
      <path fill="#EA4335" d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75L86.1 57.5c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 11.2z"/>
      <path fill="#00832D" d="M43.65 25L57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2z"/>
      <path fill="#2684FC" d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"/>
      <path fill="#FFBA00" d="M73.4 26.5l-13.5-23.3a9 9 0 0 0-2.5-1.8L43.65 25 59.8 53h27.45c0-1.55-.4-3.1-1.2-4.5z"/>
    </svg>
  );
}

/* ── Microsoft Excel ─────────────────────────────────────── */
function ExcelIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <path fill="#169154" d="M29 6H15.744C14.781 6 14 6.781 14 7.744v7.259l15 9 7.5-3 1.5 3v-16.3C38 7.14 37.19 6 35.7 6H29z"/>
      <path fill="#18482a" d="M14 15.003h15v9.003H14z"/>
      <path fill="#169154" d="M29 15.003h9.3v9.003H29z"/>
      <path fill="#29c27f" d="M14 24.006h15v8.926H14z"/>
      <path fill="#27663f" d="M29 24.006h9.3v8.926H29z"/>
      <path fill="#169154" d="M14 32.932h15V41H14z"/>
      <path fill="#1e8449" d="M29 32.932h9.3V41H29z"/>
      <path fill="#0c7238" d="M14 7.744v7.259h15V6H15.744C14.781 6 14 6.781 14 7.744z"/>
      <path fill="#fff" d="M21.5 19l-2.5 4 2.5 4H19l-1.5-2.5L16 27h-2.5l3-4.5-3-4.5H16l1.5 2.5L19 19h2.5z"/>
    </svg>
  );
}

export function ToolLogo({ name, size = 20 }: ToolLogoProps) {
  switch (name) {
    case "gmail":   return <GmailIcon size={size} />;
    case "monday":  return <MondayIcon size={size} />;
    case "sheets":  return <SheetsIcon size={size} />;
    case "drive":   return <DriveIcon size={size} />;
    case "excel":   return <ExcelIcon size={size} />;
    default:        return null;
  }
}

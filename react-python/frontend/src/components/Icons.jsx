// Small inline SVG icon set (24px grid, currentColor).
const P = ({ children, size = 20, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...rest}>{children}</svg>
)
export const Calendar = (p) => <P {...p}><rect x="3" y="4" width="18" height="17" rx="3" /><path d="M8 2v4M16 2v4M3 10h18" /></P>
export const Grid = (p) => <P {...p}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><circle cx="17.5" cy="17.5" r="3.5" /></P>
export const Chart = (p) => <P {...p}><path d="M3 3v18h18" /><path d="m7 15 4-5 3 3 5-7" /></P>
export const Wallet = (p) => <P {...p}><path d="M12 3c-2 2-5 4-5 9a5 5 0 0 0 10 0c0-5-3-7-5-9Z" /><path d="M9 3h6" /></P>
export const Chevron = ({ dir = 'down', ...p }) => <P {...p} style={{ transform: `rotate(${{ down: 0, up: 180, left: 90, right: -90 }[dir]}deg)` }}><path d="m6 9 6 6 6-6" /></P>
export const Help = (p) => <P {...p}><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01" /></P>
export const Message = (p) => <P {...p}><path d="M4 5h16v11H9l-5 4Z" /></P>
export const Bell = (p) => <P {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0" /></P>
export const Search = (p) => <P {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></P>
export const Filter = (p) => <P {...p}><path d="M3 5h18l-7 8v6l-4-2v-4Z" /></P>
export const Refresh = (p) => <P {...p}><path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5" /></P>
export const Download = (p) => <P {...p}><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></P>
export const Trend = (p) => <P {...p}><path d="m3 17 6-6 4 4 8-8M15 7h6v6" /></P>
export const Cloud = (p) => <P {...p}><circle cx="9" cy="9" r="3" /><path d="M7 20a4 4 0 0 1 0-8h9a4 4 0 0 1 0 8Z" /></P>

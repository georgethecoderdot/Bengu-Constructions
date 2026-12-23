const shapes = {
  arrow: <><path d="M4 12h15M13 6l6 6-6 6"/></>,
  phone: <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5Z"/>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  pin: <><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  tiles: <><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M9 3v6m6 0v6m-6 0v6"/></>,
  bath: <><path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2ZM5 12V5a2 2 0 0 1 4 0v1M6 19l-1 2m13-2 1 2M2 12h20"/></>,
  layers: <><path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/></>,
  brick: <><rect x="2" y="4" width="20" height="16" rx="1"/><path d="M2 9h20M2 14h20M8 4v5m8 0v5m-8 0v6"/></>,
  drop: <path d="M12 2C9 7 5 11 5 15a7 7 0 1 0 14 0c0-4-4-8-7-13Zm-3 14c0 1.5 1.5 3 3 3"/>,
  house: <><path d="m2 11 10-8 10 8M5 10v11h14V10M9 21v-7h6v7"/></>,
  message: <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3 20.5l1.5-5A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M9 7.5 7.5 8c0 4 4.5 8 8 7.5l1-2-3-1.5-1 1c-1.5-.5-2.5-1.5-3-3l1-1-1.5-1.5Z"/></>,
};
export default function Icon({ name, className = 'h-5 w-5' }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>{shapes[name]}</svg>;
}

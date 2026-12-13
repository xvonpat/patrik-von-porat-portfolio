const paths = {
  home: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
  chart: 'M4 20v-6 M10 20V4 M16 20V9 M22 20V6',
  storage: 'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0 M3 6v12a9 3 0 0 0 18 0V6 M3 12a9 3 0 0 0 18 0',
  map: 'M9 3h6v5H9z M2 16h6v5H2z M16 16h6v5h-6z M12 8v4 M5 16v-4h14v4',
  theme: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z M12 3v18 M16 7v10',
  pen: 'M4 16 17 3l4 4L8 20l-5 1z M14 6l4 4 M3 21l5-5',
  file: 'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h4',
  image: 'M3 4h18v16H3z M3 17l5-5 4 4 4-6 5 6 M10 9a1.5 1.5 0 1 0-3 0 1.5 1.5 0 1 0 3 0',
  album: 'M3 6h18v15H3z M6 2h12 M7 11h10',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  out: 'M5 19 19 5 M6 5h13v13',
  plus: 'M12 4v16 M4 12h16',
  close: 'M6 6l12 12 M6 18 18 6',
  check: 'M4 12l5 5L20 6',
};
export function Icon({ name, size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

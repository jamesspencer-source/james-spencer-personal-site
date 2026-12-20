const paths = {
  out: "M5 19 19 5M6 5h13v13",
  down: "M12 3v17M5 13l7 7 7-7",
  up: "M12 21V4m-7 7 7-7 7 7",
  file: "M5 2.5H14l5 5v14H5zM14 2.5v5h5M8.5 12h7M8.5 16h5",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  menu: "M2 8h20M2 16h20",
  close: "M4 4l16 16M20 4 4 20",
} as const;

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className={`icon ${name}`} aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export function Wordmark() {
  return (
    <svg viewBox="0 0 115 40" className="mark" width="73" height="26" fill="currentColor" aria-hidden="true">
      <path d="M1 25h8c0 5 3 7 7 7 5 0 7-3 7-7V2h8v23c0 9-5 14-15 14C6 39 1 34 1 25Zm36 13V2h10l10 23L67 2h10v36h-8V15L60 35h-6l-9-20v23ZM81 27h8c1 4 4 5 9 5 4 0 7-1 7-4 0-7-23-1-23-16C82 5 88 1 97 1c8 0 15 4 15 12h-8c-1-4-4-5-8-5s-6 1-6 4c0 6 23 1 23 15 0 8-6 12-16 12-9 0-15-4-16-12Z" />
    </svg>
  );
}

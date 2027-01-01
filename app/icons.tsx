const paths = {
  bell: "M5 10a7 7 0 1 1 14 0v3l2 4H3l2-4Zm5 10a2.4 2.4 0 0 0 4 0",
  pen: "m15 5 4 4M4 20l4.5-1L21 6.5 17.5 3 5 15.5 4 20Z",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2.25 5.25L21 21",
  bookmark: "M5 3h14v18l-7-4.8L5 21Z",
  close: "M5 5l14 14M19 5 5 19",
  menu: "M2 6h20M2 12h20M2 18h20",
  arrow: "M3 12h18m-7-7 7 7-7 7",
  external: "M5 19 19 5M5 5h14v14",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
};

export function Icon({ name, size = 22 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

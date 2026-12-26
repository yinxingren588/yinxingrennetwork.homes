const paths = {
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  upRight: '<path d="M6 18 18 6M6.5 6H18v11.5"/>',
  arrow: '<path d="M3 12h17M13 5l7 7-7 7"/>',
  down: '<path d="M12 3v17M5 13l7 7 7-7"/>',
  up: '<path d="M12 21V4M5 11l7-7 7 7"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.25" ry="9.5"/><path d="M2.5 12h19"/>',
  plane: '<path d="m3 10 17.2-7a.8.8 0 0 1 1 1L16 21l-5.4-7.4L3 10Z" fill="currentColor" stroke="currentColor"/><path d="M10.6 13.6 17 7.5" stroke="var(--plane-line,#3471fc)"/>',
  gift: '<path d="M3 13h18V8H3zM5 13v8h14v-8M12 8v13M12 8C11 1 5 1 5 5.2 5 8 8.4 8 12 8Zm0 0c1-7 7-7 7-2.8C19 8 15.6 8 12 8Z"/>',
  copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M5 15H4a1.5 1.5 0 0 1-1.5-1.5V4A1.5 1.5 0 0 1 4 2.5h9.5A1.5 1.5 0 0 1 15 4v1"/>',
  check:'<path d="m4.5 12.5 5 5 10-11" stroke-width="2.6"/>',
  schedule:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M3 10h18m-13 5 2 2 5-4"/>',
  infinity:'<path d="M12 12c-2.2-3.2-3.6-5-6-5a5 5 0 0 0 0 10c2.4 0 4-2.3 6-5 2.2-3.2 3.6-5 6-5a5 5 0 1 1 0 10c-2.4 0-4-2.3-6-5Z"/>',
  help:'<path d="M3 15v-3a9 9 0 0 1 18 0v4a5 5 0 0 1-5 5h-3"/><rect x="3" y="11" width="4" height="7" rx="2"/><rect x="17" y="11" width="4" height="7" rx="2"/>',
  ticket:'<path d="M21 5H3v4a3 3 0 0 1 0 6v4h18v-4a3 3 0 0 1 0-6V5Zm-6 0v2m0 4v2m0 4v2"/>',
  star:'<path d="M12 2.25 15 9l7 .5-5.3 4.9 1.55 7L12 17.65 5.75 21.4l1.55-7L2 9.5 9 9Z"/>',
  silver:'<path d="M7 2h10l5 7-10 13L2 9ZM2 9h20M12 2 8 9l4 13 4-13Z"/>',
  gold:'<path d="m3 17-1-12 5.9 5L12 3l4.1 7L22 5l-1 12Zm1 4h16"/>',
  platinum:'<path d="m12 2 8.5 5v10l-8.5 5-8.5-5V7Zm0 0v20M3.5 7l17 10m-17 0 17-10"/>',
  diamond:'<path d="M12 2c1.6 6.5 3.5 8.4 10 10-6.5 1.6-8.4 3.5-10 10-1.6-6.5-3.5-8.4-10-10C8.5 10.4 10.4 8.5 12 2ZM20 2v4m-2-2h4"/>',
  king:'<path d="M4 21V4a1 1 0 0 1 1-1h9v18m0-13h5a1 1 0 0 1 1 1v12M2 21h20M8 7h2m-2 4h2m-2 4h2"/>',
  data:'<path d="m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6m0-10v.1"/>'
}

export function icon(name) {
  if (!(name in paths)) throw new Error('Unknown icon ' + name)
  return `<svg class="icon icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`
}

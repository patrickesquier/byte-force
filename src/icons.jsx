// Icons — minimal feather-style SVGs
const Icon = ({ d, size = 16, stroke = "currentColor", fill = "none", strokeWidth = 1.6 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
       strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const I = {
  board:     (p) => <Icon {...p} d={["M3 5a2 2 0 0 1 2-2h4v18H5a2 2 0 0 1-2-2Z","M9 3h6v12H9z","M15 3h4a2 2 0 0 1 2 2v10h-6z"]} />,
  activity:  (p) => <Icon {...p} d={["M4 5h16","M4 12h10","M4 19h16"]} />,
  group:     (p) => <Icon {...p} d={["M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2","M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8","M23 21v-2a4 4 0 0 0-3-3.87","M16 3.13a4 4 0 0 1 0 7.75"]} />,
  bell:      (p) => <Icon {...p} d={["M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9","M13.73 21a2 2 0 0 1-3.46 0"]} />,
  user:      (p) => <Icon {...p} d={["M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2","M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8"]} />,
  plus:      (p) => <Icon {...p} d={["M12 5v14","M5 12h14"]} />,
  search:    (p) => <Icon {...p} d={["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z","m21 21-4.3-4.3"]} />,
  filter:    (p) => <Icon {...p} d={["M22 3H2l8 9.5V19l4 2v-8.5z"]} />,
  calendar:  (p) => <Icon {...p} d={["M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","M16 2v4","M8 2v4","M3 10h18"]} />,
  clock:     (p) => <Icon {...p} d={["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z","M12 7v5l3 2"]} />,
  msg:       (p) => <Icon {...p} d={["M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8Z"]} />,
  paperclip: (p) => <Icon {...p} d={["m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"]} />,
  check:     (p) => <Icon {...p} d="m5 13 4 4L19 7" strokeWidth={2.4} />,
  x:         (p) => <Icon {...p} d={["M18 6 6 18","M6 6l12 12"]} />,
  more:      (p) => <Icon {...p} d={["M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2","M19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2","M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2"]} fill="currentColor" stroke="none" />,
  sliders:   (p) => <Icon {...p} d={["M4 21v-7","M4 10V3","M12 21v-9","M12 8V3","M20 21v-5","M20 12V3","M1 14h6","M9 8h6","M17 16h6"]} />,
  edit:      (p) => <Icon {...p} d={["M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7","M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"]} />,
  arrow:     (p) => <Icon {...p} d={["M5 12h14","m12 5 7 7-7 7"]} />,
  logout:    (p) => <Icon {...p} d={["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4","M16 17l5-5-5-5","M21 12H9"]} />,
  flag:      (p) => <Icon {...p} d={["M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z","M4 22V15"]} />,
};

window.I = I;

// The Avalon Nexus logo: the wordmark AVALON NEXUS with the Soft Spectrum symbol (four rounded
// spokes meeting at a centre dot) as the X. The shapes are outlines, so no font has to load.
// Brand rule: the letters are only ever white or black. The symbol carries the Soft Spectrum
// colour: lavender on the left, mint on the right, aqua at the inner tips. Pass tone="mono"
// where one colour is needed. The colour moves through the symbol (the ss-* keyframes in
// app/globals.css) and stays still for visitors who ask for reduced motion.
import { useId } from "react";

// AVALON in Outfit Regular, then N, E, U and S of NEXUS in Outfit ExtraBold.
const LETTERS = [
  "M431 1400 715 706H783L1066 1400H964L731 813H766L531 1400ZM566 1243V1161H931V1243Z",
  "M1489.98 1400 1211.98 706H1313.98L1542.98 1293H1505.98L1736.98 706H1837.98L1557.98 1400Z",
  "M1984.98 1400 2268.98 706H2336.98L2619.98 1400H2517.98L2284.98 813H2319.98L2084.98 1400ZM2119.98 1243V1161H2484.98V1243Z",
  "M2903.98 1400V706H2997.98V1400ZM2967.98 1400V1314H3339.98V1400Z",
  "M3891.98 1410Q3817.98 1410 3753.98 1382.5Q3689.98 1355 3641.98 1305.5Q3593.98 1256 3567.48 1191Q3540.98 1126 3540.98 1052Q3540.98 977 3567.48 912.5Q3593.98 848 3641.48 799Q3688.98 750 3752.48 723Q3815.98 696 3889.98 696Q3963.98 696 4027.48 723Q4090.98 750 4138.98 799Q4186.98 848 4213.98 913Q4240.98 978 4240.98 1053Q4240.98 1127 4213.98 1192Q4186.98 1257 4139.48 1306Q4091.98 1355 4028.48 1382.5Q3964.98 1410 3891.98 1410ZM3889.98 1320Q3964.98 1320 4021.48 1285.5Q4077.98 1251 4110.98 1190.5Q4143.98 1130 4143.98 1052Q4143.98 994 4124.98 945.5Q4105.98 897 4071.98 861Q4037.98 825 3991.98 805.5Q3945.98 786 3889.98 786Q3815.98 786 3759.48 820Q3702.98 854 3670.48 914Q3637.98 974 3637.98 1052Q3637.98 1110 3656.48 1159.5Q3674.98 1209 3708.48 1244.5Q3741.98 1280 3788.48 1300Q3834.98 1320 3889.98 1320Z",
  "M4549.98 1400V706H4615.98L4643.98 815V1400ZM5029.98 1400 4603.98 831 4615.98 706 5042.98 1274ZM5029.98 1400 5001.98 1297V706H5095.98V1400Z",
  "M5696 1400V691H5821L5875 836V1400ZM6185 1400 5771 874 5821 691 6236 1217ZM6185 1400 6139 1251V691H6318V1400Z",
  "M6603.98 1400V691H6782.98V1400ZM6745.98 1400V1249H7129.98V1400ZM6745.98 1112V965H7093.98V1112ZM6745.98 842V691H7123.98V842Z",
  "M8643 1411Q8553 1411 8484.5 1373.5Q8416 1336 8378 1269Q8340 1202 8340 1117V691H8518V1130Q8518 1168 8534.5 1195.5Q8551 1223 8579.5 1237.5Q8608 1252 8643 1252Q8679 1252 8706 1237.5Q8733 1223 8749 1196Q8765 1169 8765 1131V691H8945V1118Q8945 1203 8907 1269.5Q8869 1336 8801.5 1373.5Q8734 1411 8643 1411Z",
  "M9432.98 1411Q9343.98 1411 9278.48 1384Q9212.98 1357 9158.98 1299L9271.98 1185Q9308.98 1224 9350.98 1244.5Q9392.98 1265 9445.98 1265Q9490.98 1265 9515.48 1249.5Q9539.98 1234 9539.98 1207Q9539.98 1182 9521.98 1165.5Q9503.98 1149 9474.48 1136.5Q9444.98 1124 9409.48 1112.5Q9373.98 1101 9338.48 1084.5Q9302.98 1068 9273.48 1044Q9243.98 1020 9225.98 984Q9207.98 948 9207.98 895Q9207.98 827 9240.48 779Q9272.98 731 9330.98 705Q9388.98 679 9465.98 679Q9542.98 679 9607.98 705Q9672.98 731 9714.98 777L9600.98 890Q9568.98 858 9535.98 842Q9502.98 826 9463.98 826Q9426.98 826 9405.98 839Q9384.98 852 9384.98 876Q9384.98 900 9402.98 915Q9420.98 930 9450.48 941.5Q9479.98 953 9515.48 965Q9550.98 977 9585.98 993Q9620.98 1009 9650.48 1034Q9679.98 1059 9697.98 1097Q9715.98 1135 9715.98 1189Q9715.98 1295 9641.48 1353Q9566.98 1411 9432.98 1411Z",
];
const SPOKE =
  "M40.2 16.64A10.33 10.33 0 1 1 59.8 16.64L52.57 38.29A2.71 2.71 0 0 1 47.43 38.29Z";

type Side = "l" | "r";
type Tone = "spectrum" | "mono";

const SPOKES: { side: Side; turn: number }[] = [
  { side: "l", turn: 315 },
  { side: "l", turn: 225 },
  { side: "r", turn: 45 },
  { side: "r", turn: 135 },
];
// The colour along a spoke, from its broad outer end (0) to its inner tip (1), at rest.
const AXIS: Record<Side, [number, string][]> = {
  l: [
    [0, "#B9ABE9"],
    [0.18, "#9E93DF"],
    [0.42, "#8AA2E5"],
    [0.68, "#84BDEE"],
    [1, "#88DAEF"],
  ],
  r: [
    [0, "#BDF2E3"],
    [0.18, "#B0ECDC"],
    [0.42, "#93DDD9"],
    [0.68, "#8DE0DE"],
    [1, "#8AE2E0"],
  ],
};
// Satin volume: a soft shadow band down one edge of each spoke and a diffused highlight on the other.
const SHADE: Record<
  Side,
  { color: string; from: number; lit: number; to: number }
> = {
  l: { color: "#7B74D2", from: 39.67, lit: 55.2, to: 60.33 },
  r: { color: "#6FC3CF", from: 60.33, lit: 44.8, to: 39.67 },
};
// The highlight on the rounded outer end: its strength at the centre and halfway out.
const CAP_GLOW: Record<Side, [number, number]> = {
  l: [0.4, 0.15],
  r: [0.3, 0.11],
};
const SIDES: Side[] = ["l", "r"];
const NOT_ALPHANUMERIC = /[^a-zA-Z0-9]/g;

interface LogoProps {
  className?: string;
  title?: string;
  tone?: Tone;
}

function SpectrumPaint({ id }: { id: string }) {
  return (
    <defs>
      {SIDES.map((side) => (
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={`${id}-${side}`}
          key={`axis-${side}`}
          x1="50"
          x2="50"
          y1="3.04"
          y2="40.14"
        >
          {AXIS[side].map(([offset, color], index) => (
            <stop
              className={`ss-${side}${index}`}
              key={offset}
              offset={offset}
              stopColor={color}
            />
          ))}
        </linearGradient>
      ))}
      {SIDES.map((side) => (
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={`${id}-v${side}`}
          key={`volume-${side}`}
          x1={SHADE[side].from}
          x2={SHADE[side].to}
          y1="0"
          y2="0"
        >
          <stop offset="0" stopColor={SHADE[side].color} stopOpacity="0.2" />
          <stop offset="0.22" stopColor={SHADE[side].color} stopOpacity="0.5" />
          <stop offset="0.5" stopColor={SHADE[side].color} stopOpacity="0" />
          <stop offset="0.62" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.26" />
        </linearGradient>
      ))}
      {SIDES.map((side) => (
        <radialGradient
          cx={SHADE[side].lit}
          cy="6.97"
          gradientUnits="userSpaceOnUse"
          id={`${id}-c${side}`}
          key={`cap-${side}`}
          r="15.5"
        >
          <stop
            offset="0"
            stopColor="#FFFFFF"
            stopOpacity={CAP_GLOW[side][0]}
          />
          <stop
            offset="0.5"
            stopColor="#FFFFFF"
            stopOpacity={CAP_GLOW[side][1]}
          />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      ))}
      <radialGradient
        cx="48.6"
        cy="48.2"
        gradientUnits="userSpaceOnUse"
        id={`${id}-d`}
        r="10"
      >
        <stop offset="0" stopColor="#F3FFFB" />
        <stop className="ss-d" offset="1" stopColor="#E3FBF4" />
      </radialGradient>
    </defs>
  );
}

/** The symbol on its 100 by 100 grid. Mono draws it in the current text colour. */
function Spokes({ tone }: { tone: Tone }) {
  const id = `ss${useId().replace(NOT_ALPHANUMERIC, "")}`;
  if (tone === "mono") {
    return (
      <>
        {SPOKES.map(({ turn }) => (
          <path d={SPOKE} key={turn} transform={`rotate(${turn} 50 50)`} />
        ))}
        <circle cx="50" cy="50" r="7.5" />
      </>
    );
  }
  return (
    <>
      <SpectrumPaint id={id} />
      {SPOKES.map(({ side, turn }) => (
        <g key={turn} transform={`rotate(${turn} 50 50)`}>
          <path d={SPOKE} fill={`url(#${id}-${side})`} />
          <path d={SPOKE} fill={`url(#${id}-v${side})`} />
          <path d={SPOKE} fill={`url(#${id}-c${side})`} />
        </g>
      ))}
      <circle cx="50" cy="50" fill={`url(#${id}-d)`} r="7.5" />
    </>
  );
}

export function Logo({
  className,
  title = "Avalon Nexus",
  tone = "spectrum",
}: LogoProps) {
  return (
    <svg
      aria-label={title}
      className={className}
      fill="currentColor"
      role="img"
      viewBox="431 675.94 9284.98 739.12"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      {LETTERS.map((d) => (
        <path d={d} key={d} />
      ))}
      <g transform="translate(7218 535.5) scale(10.2)">
        <Spokes tone={tone} />
      </g>
    </svg>
  );
}

/** The symbol on its own 100 by 100 grid, for decoration that already has a text label beside it. */
export function ConvergeGlyph({
  className,
  tone = "spectrum",
}: {
  className?: string;
  tone?: Tone;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Spokes tone={tone} />
    </svg>
  );
}

export function LogoMark({
  className,
  title = "Avalon Nexus mark",
  tone = "spectrum",
}: LogoProps) {
  return (
    <svg
      aria-label={title}
      className={className}
      fill="currentColor"
      role="img"
      viewBox="13.77 13.77 72.46 72.46"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <Spokes tone={tone} />
    </svg>
  );
}

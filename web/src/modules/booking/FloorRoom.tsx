const TERRACE = "M676,112 L752,112 C884,130 944,240 936,344 C928,462 846,548 760,556 L676,556 Z";
const HALL = "M60,170 L130,104 L196,104 L232,44 L372,44 L408,104 L664,104 L664,568 L152,568 L60,482 Z";
const WALLS =
  "M60,170 L130,104 L196,104 L232,44 L372,44 L408,104 L664,104 L664,258 M664,336 L664,568 L152,568 L60,482 L60,430 M60,358 L60,170";
const WINDOWS = "M204,93 L226,55 M244,44 L360,44 M378,55 L400,93 M60,200 L60,270 M270,568 L420,568";
const PLANKS =
  "M676,154 H905 M676,196 H928 M676,238 H938 M676,280 H942 M676,322 H944 M676,364 H942 M676,406 H934 M676,448 H920 M676,490 H892 M676,532 H840";

const SIGNS = [
  { x: 76, y: 292, text: "ЗАЛА" },
  { x: 594, y: 512, text: "БАР" },
  { x: 692, y: 140, text: "ТЕРАСА" },
];

export function FloorRoom() {
  return (
    <>
      <path d={TERRACE} strokeWidth="3" className="fill-tint stroke-edge" />
      <path d={PLANKS} strokeWidth="1.5" className="fill-none stroke-line" />
      <path d={HALL} className="fill-card" />
      <path d="M448,104 L664,104 L664,262 L532,262 L448,188 Z" strokeWidth="5" strokeLinejoin="round" className="fill-line stroke-edge" />
      <path d={WALLS} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" className="fill-none stroke-ink" />
      <path d={WINDOWS} strokeWidth="4" className="stroke-bloom" />
      <path d="M60,358 L132,358 M664,258 L726,284" strokeWidth="4" className="stroke-ink" />
      <path d="M132,358 A72,72 0 0 1 60,430" strokeWidth="2" strokeDasharray="5 5" className="fill-none stroke-edge" />
      <text x="566" y="184" textAnchor="middle" className="fill-muted text-[17px] tracking-widest">
        КУХНЯ
      </text>
      <text transform="translate(52 394) rotate(-90)" textAnchor="middle" className="fill-muted text-[14px]">
        ВХІД
      </text>
      {SIGNS.map(({ x, y, text }) => (
        <text key={text} x={x} y={y} className="fill-bloom text-[14px] font-bold tracking-[0.2em]">
          {text}
        </text>
      ))}
    </>
  );
}

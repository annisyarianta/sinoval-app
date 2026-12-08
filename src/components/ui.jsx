import LOGO from "../assets/logo.png";
import { useState } from "react";
import { IC, STAGES, YEARS } from "../data";

export const I = ({ n, s = 18 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={IC[n]} />
  </svg>
);

export const Pill = ({ t }) => {
  const c =
    t === "Reject"
      ? "bg-red-500/15 text-red-700"
      : t === "Pending"
        ? "tn mt"
        : t === "Accept"
          ? "bg-teal/15 text-[#02736F]"
          : "bg-cyan/15 text-[#036C8C]";
  return <span className={"pill " + c}>{t}</span>;
};

export const Av = ({ n }) => (
  <span className="flex -space-x-2">
    {Array.from({ length: n }).map((_, i) => (
      <span
        key={i}
        className="w-6 h-6 rounded-full border-2 border-[var(--sf)]"
        style={{
          background: ["#03B0AC", "#05B0DD", "#DCE020", "#00798C"][i % 4],
        }}
      ></span>
    ))}
  </span>
);

export const Card = ({ c = "", children }) => (
  <div className={"sf border ln rounded-2xl " + c}>{children}</div>
);

export const Head = ({ t, sub, children }) => (
  <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
    <div>
      <h1 className="text-2xl font-bold tracking-tight">{t}</h1>
      {sub && <p className="mt text-sm mt-1">{sub}</p>}
    </div>
    {children}
  </div>
);

export const Tbl = ({ head, children }) => (
  <Card c="scroll-x">
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </Card>
);

export const Logo = ({ h = 36 }) => (
  <span className="logo">
    <img src={LOGO} alt="Kemenkes RSJPD Harapan Kita" style={{ height: h }} />
  </span>
);

export const Track = ({ cur }) => (
  <ol className="flex items-start w-full">
    {STAGES.map((s, i) => (
      <li
        key={s}
        className="flex-1 flex flex-col items-center text-center relative"
      >
        {i > 0 && (
          <span
            className="absolute top-4 right-1/2 w-full h-0.5"
            style={{ background: i <= cur ? "#03B0AC" : "var(--line)" }}
          ></span>
        )}
        <span
          className="relative z-10 w-8 h-8 rounded-full grid place-items-center text-xs font-bold"
          style={{
            background:
              i < cur ? "#03B0AC" : i === cur ? "#DCE020" : "var(--sf)",
            border: i > cur ? "2px solid var(--line)" : "0",
            color: i < cur ? "#fff" : i === cur ? "#0A3D47" : "var(--mute)",
          }}
        >
          {i < cur ? <I n="check" s={14} /> : i + 1}
        </span>
        <span
          className={
            "text-[11px] mt-2 leading-tight px-1 " +
            (i === cur ? "font-bold" : "mt")
          }
        >
          {s}
        </span>
      </li>
    ))}
  </ol>
);

export const YearTabs = ({ v, set }) => (
  <div
    className="tn rounded-xl p-1 flex text-sm font-semibold"
    role="group"
    aria-label="Pilih tahun"
  >
    {YEARS.map((y) => (
      <button
        key={y}
        aria-pressed={v === y}
        onClick={() => set(y)}
        className={
          "rounded-lg px-3 py-1.5 transition-colors " +
          (v === y ? "sf shadow-sm" : "mt")
        }
      >
        {y}
      </button>
    ))}
  </div>
);

export const applyTheme = (m) => {
  const r = document.documentElement;
  if (m === "light" || m === "dark") r.setAttribute("data-theme", m);
  else r.removeAttribute("data-theme");
  try {
    localStorage.setItem("tema", m);
  } catch (e) {}
};

export const ThemeToggle = () => {
  const [m, setM] = useState(() => {
    try {
      return localStorage.getItem("tema") || "auto";
    } catch (e) {
      return "auto";
    }
  });
  return (
    <div
      className="tn rounded-xl p-1 flex text-xs font-semibold"
      role="group"
      aria-label="Tema tampilan"
    >
      {[
        ["light", "Terang"],
        ["dark", "Gelap"],
        ["auto", "Auto"],
      ].map(([k, l]) => (
        <button
          key={k}
          aria-pressed={m === k}
          onClick={() => {
            setM(k);
            applyTheme(k);
          }}
          className={
            "rounded-lg px-2.5 py-1.5 transition-colors " +
            (m === k ? "sf shadow-sm" : "mt")
          }
        >
          {l}
        </button>
      ))}
    </div>
  );
};

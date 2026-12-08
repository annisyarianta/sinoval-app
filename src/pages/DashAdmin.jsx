import { useState } from "react";
import { ALL, HIST, STAGES, YEARS } from "../data";
import { Card, Head, Pill, YearTabs } from "../components/ui";

const tot = (y) => HIST[y].dir.reduce((s, d) => s + d[1] + d[2], 0);
const maxT = Math.max(...YEARS.map(tot));
const KAT = ["Semua", "Pelayanan", "Non pelayanan"];
const C = 2 * Math.PI * 14;

export function DashAdmin() {
  const [kat, setKat] = useState("Semua");
  const [tahap, setTahap] = useState(null);
  const [th, setTh] = useState(2026);
  const { dir: DIR, funnel: FUNNEL, menang, impl } = HIST[th];

  const val = ([, a, b]) =>
    kat === "Pelayanan" ? a : kat === "Non pelayanan" ? b : a + b;
  const rows = DIR.map((d) => [d[0], val(d)]);
  const total = rows.reduce((s, r) => s + r[1], 0);
  const mx = Math.max(...rows.map((r) => r[1]), 1);
  const pel = DIR.reduce((s, d) => s + d[1], 0);
  const non = DIR.reduce((s, d) => s + d[2], 0);
  const pPel = (pel / (pel + non)) * C;

  const list = ALL.filter(
    (p) =>
      p.d.startsWith(String(th)) &&
      (kat === "Semua" || p.k.toLowerCase() === kat.toLowerCase()) &&
      (tahap === null || p.s === tahap),
  );

  return (
    <div>
      <Head
        t="Dashboard admin"
        sub={
          "Ringkasan usulan inovasi tahun " +
          th +
          ". Klik grafik untuk menyaring."
        }
      >
        <div className="flex flex-wrap gap-2">
          <YearTabs v={th} set={setTh} />
          <div
            className="tn rounded-xl p-1 flex text-sm font-semibold"
            role="group"
            aria-label="Filter kategori"
          >
            {KAT.map((k) => (
              <button
                key={k}
                aria-pressed={kat === k}
                onClick={() => setKat(k)}
                className={
                  "rounded-lg px-3 py-1.5 transition-colors " +
                  (kat === k ? "sf shadow-sm" : "mt")
                }
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      </Head>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {[
          ["Total inovasi", total, "Sesuai filter kategori"],
          ["Perlu direview", FUNNEL[1], "Menunggu keputusan admin"],
          [
            "Pemenang inovasi",
            menang,
            menang ? "Sudah diumumkan" : "Belum diumumkan",
          ],
          ["Implementasi", impl, impl ? "Laporan masuk" : "Belum ada laporan"],
        ].map(([l, v, s], i) => (
          <Card key={l} c="p-5 relative overflow-hidden">
            {i === 1 && (
              <span className="absolute left-0 top-0 bottom-0 w-1 bg-lime" />
            )}
            <p className="mt text-sm">{l}</p>
            <p className="text-4xl font-extrabold mt-2 tabular-nums">{v}</p>
            <p className="mt text-xs mt-1">{s}</p>
          </Card>
        ))}
      </div>

      <Card c="p-6 mb-4">
        <p className="font-bold">Tren usulan per tahun</p>
        <p className="mt text-sm mb-4">Klik batang untuk berpindah tahun.</p>
        <div className="flex items-end gap-4">
          {YEARS.map((y) => (
            <button
              key={y}
              onClick={() => setTh(y)}
              aria-pressed={th === y}
              className="flex-1 flex flex-col items-center justify-end gap-1"
            >
              <b className="text-sm tabular-nums">{tot(y)}</b>
              <span
                className="w-full max-w-[72px] rounded-t-lg transition-all duration-500"
                style={{
                  height: Math.round((tot(y) / maxT) * 80) + "px",
                  background: th === y ? "#DCE020" : "#03B0AC",
                  opacity: th === y ? 1 : 0.6,
                }}
              ></span>
              <span className={"text-xs " + (th === y ? "font-bold" : "mt")}>
                {y}
              </span>
            </button>
          ))}
        </div>
      </Card>

      <Card c="p-6 mb-4">
        <p className="font-bold">Alur usulan</p>
        <p className="mt text-sm mb-4">
          Pilih tahap untuk melihat usulan di tahap itu.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {STAGES.map((s, i) => (
            <button
              key={s}
              aria-pressed={tahap === i}
              onClick={() => setTahap(tahap === i ? null : i)}
              className="text-left rounded-xl p-4 border-2 transition hover:-translate-y-0.5"
              style={{
                borderColor: tahap === i ? "#03B0AC" : "var(--line)",
                background: tahap === i ? "var(--tint)" : "var(--sf)",
              }}
            >
              <span className="text-2xl font-extrabold tabular-nums block">
                {FUNNEL[i]}
              </span>
              <span className="text-xs mt font-semibold">{s}</span>
            </button>
          ))}
        </div>
      </Card>

      <div className="grid lg:grid-cols-5 gap-4 mb-4">
        <Card c="p-6 lg:col-span-2">
          <p className="font-bold">Kategori usulan</p>
          <div className="flex items-center gap-6 mt-5">
            <div className="relative w-32 h-32 shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                {[
                  ["Non pelayanan", "#05B0DD", C, 0],
                  ["Pelayanan", "#03B0AC", pPel, 0],
                ].map(([n, col, len]) => (
                  <circle
                    key={n}
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke={col}
                    strokeWidth={kat === n ? 6.5 : 5}
                    strokeDasharray={len + " " + C}
                    opacity={kat === "Semua" || kat === n ? 1 : 0.25}
                    className="cursor-pointer transition-all"
                    onClick={() => setKat(kat === n ? "Semua" : n)}
                  />
                ))}
              </svg>
              <span className="absolute inset-0 grid place-items-center text-center pointer-events-none">
                <span>
                  <b className="text-2xl block leading-none">{total}</b>
                  <span className="mt text-[11px]">usulan</span>
                </span>
              </span>
            </div>
            <ul className="text-sm space-y-2">
              {[
                ["Pelayanan", pel, "bg-teal"],
                ["Non pelayanan", non, "bg-cyan"],
              ].map(([n, v, bg]) => (
                <li key={n}>
                  <button
                    className="flex items-center gap-2"
                    onClick={() => setKat(kat === n ? "Semua" : n)}
                  >
                    <i className={"w-3 h-3 rounded-full " + bg}></i>
                    {n} <b>{v}</b>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card c="p-6 lg:col-span-3">
          <p className="font-bold mb-4">Proposal per direktorat</p>
          <div className="space-y-3">
            {rows.map(([n, v]) => (
              <div key={n} className="flex items-center gap-3 text-sm group">
                <span className="w-36 mt shrink-0">{n}</span>
                <span className="flex-1 h-3 tn rounded-full overflow-hidden">
                  <span
                    className="block h-full rounded-full transition-all duration-500"
                    style={{
                      width: (v / mx) * 100 + "%",
                      background: v === mx ? "#DCE020" : "#03B0AC",
                    }}
                  ></span>
                </span>
                <b className="w-6 text-right tabular-nums">{v}</b>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card c="p-0 scroll-x">
        <div className="flex items-center justify-between px-5 pt-5">
          <p className="font-bold">
            Usulan {tahap !== null ? "di tahap " + STAGES[tahap] : "terbaru"}
            <span className="mt font-medium text-sm"> ({list.length})</span>
          </p>
          {(tahap !== null || kat !== "Semua") && (
            <button
              className="lk text-sm font-semibold"
              onClick={() => {
                setTahap(null);
                setKat("Semua");
              }}
            >
              Hapus filter
            </button>
          )}
        </div>
        {list.length ? (
          <table>
            <tbody>
              {list.map((p) => (
                <tr key={p.n}>
                  <td className="font-semibold max-w-xs">{p.n}</td>
                  <td className="mt">{p.u}</td>
                  <td>{p.k}</td>
                  <td>
                    <Pill t={p.st} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="mt text-sm px-5 py-8 text-center">
            Belum ada usulan untuk filter ini. Coba pilih tahap lain.
          </p>
        )}
      </Card>
    </div>
  );
}

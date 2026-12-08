import { useState } from "react";
import { STAGES, ALL } from "../data";
import { I, Av, Card, Head, Pill, Track, YearTabs } from "../components/ui";

const TABS = [
  ["Semua", null],
  ["Diterima", "Accept"],
  ["Menunggu", "Pending"],
  ["Ditolak", "Reject"],
];

export function DashPeserta({ go }) {
  const [tab, setTab] = useState(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);
  const [yr, setYr] = useState(2026);
  const base = ALL.filter((p) => p.d.startsWith(String(yr)));

  const count = (s) => base.filter((p) => s === null || p.st === s).length;
  const rows = base.filter(
    (p) =>
      (tab === null || p.st === tab) &&
      p.n.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div>
      <Head
        t="Selamat datang kembali"
        sub={"Pantau usulan inovasi Anda, tahun " + yr + "."}
      >
        <div className="flex flex-wrap gap-2">
          <YearTabs v={yr} set={setYr} />
          <button
            className="btn flex items-center gap-2"
            onClick={() => go("daftar")}
          >
            <I n="plus" s={16} /> Daftar inovasi
          </button>
        </div>
      </Head>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {TABS.map(([l, s]) => (
          <button
            key={l}
            onClick={() => setTab(tab === s ? null : s)}
            aria-pressed={tab === s}
            className="sf border-2 rounded-2xl p-5 text-left transition hover:-translate-y-0.5"
            style={{ borderColor: tab === s ? "#03B0AC" : "var(--line)" }}
          >
            <span className="mt text-sm block">
              {s === null ? "Total inovasi" : l}
            </span>
            <span className="text-3xl font-extrabold tabular-nums mt-1 block">
              {count(s)}
            </span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <p className="font-bold">
          Usulan saya{" "}
          <span className="mt font-medium text-sm">({rows.length})</span>
        </p>
        <input
          className="inp !w-64"
          placeholder="Cari judul inovasi"
          aria-label="Cari"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="space-y-3">
        {rows.map((p) => {
          const o = open === p.n;
          return (
            <Card key={p.n}>
              <button
                className="w-full flex flex-wrap items-center gap-x-4 gap-y-2 p-5 text-left"
                aria-expanded={o}
                onClick={() => setOpen(o ? null : p.n)}
              >
                <span className="flex-1 min-w-[220px]">
                  <b className="block">{p.n}</b>
                  <span className="mt text-xs">
                    Didaftarkan {p.d} · {p.k}
                  </span>
                </span>
                <Av n={p.m} />
                <Pill t={p.st} />
                <span className="pill bg-cyan/15 text-[#036C8C]">
                  {STAGES[p.s]}
                </span>
                <span
                  className="lk"
                  style={{
                    transform: o ? "rotate(180deg)" : "none",
                    transition: "transform .2s",
                  }}
                >
                  ▾
                </span>
              </button>
              {o && (
                <div className="px-5 pb-6 pt-2 border-t ln pop">
                  <div className="mt-5 mb-6">
                    <Track cur={p.s} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                    <span className="mt">Unit kerja: {p.u}</span>
                    <button className="btn2" onClick={() => go("progress")}>
                      Buka progres lengkap
                    </button>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
        {!rows.length && (
          <Card c="p-8 text-center">
            <p className="mt text-sm">
              Tidak ada usulan yang cocok. Hapus pencarian atau pilih status
              lain.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}

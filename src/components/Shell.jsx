import { useState } from "react";
import { MSG, NAV } from "../data";
import { I, Card, Logo, ThemeToggle } from "./ui";
import { DashPeserta } from "../pages/DashPeserta";
import { DashAdmin } from "../pages/DashAdmin";
import { Daftar } from "../pages/Daftar";
import { Progress } from "../pages/Progress";
import { Jadwal } from "../pages/Jadwal";
import { Pemenang } from "../pages/Pemenang";
import { Monev } from "../pages/Monev";
import { Inovasi } from "../pages/Inovasi";
import { Users } from "../pages/Users";
import { Review } from "../pages/Review";
import { Assess } from "../pages/Assess";

export function Shell({ role, go }) {
  const [pg, setPg] = useState("dash");
  const [nb, setNb] = useState(false);
  const [bell, setBell] = useState(false);
  const [pf, setPf] = useState(false);
  const [tt, setTt] = useState("");
  const toast = (m) => {
    setTt(m);
    setTimeout(() => setTt(""), 2400);
  };
  const admin = role === "admin";
  const P = {
    dash: admin ? <DashAdmin /> : <DashPeserta go={setPg} />,
    daftar: <Daftar go={setPg} toast={toast} />,
    progress: <Progress />,
    jadwal: <Jadwal />,
    pemenang: <Pemenang />,
    monev: <Monev admin={admin} />,
    inovasi: <Inovasi />,
    users: <Users />,
    review: <Review toast={toast} />,
    assess: <Assess toast={toast} />,
  };
  const side = (
    <nav className="flex flex-col gap-1 px-3" aria-label="Menu utama">
      {NAV[role].map(([k, l, ic]) => (
        <button
          key={k}
          className={"nav " + (pg === k ? "on" : "")}
          onClick={() => {
            setPg(k);
            setNb(false);
          }}
          aria-current={pg === k ? "page" : undefined}
        >
          <I n={ic} />
          {l}
        </button>
      ))}
    </nav>
  );
  return (
    <div className="min-h-full lg:flex">
      <aside className="hidden lg:flex flex-col gap-6 w-64 shrink-0 sf border-r ln py-5 sticky top-0 h-screen">
        <div className="px-4">
          <Logo h={32} />
        </div>
        {side}
        <p className="mt-auto px-6 text-xs mt">
          {admin ? "Master Admin" : "Peserta inovasi"}
        </p>
      </aside>
      {nb && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/40"
          onClick={() => setNb(false)}
        >
          <aside
            className="sf w-64 h-full py-5 flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4">
              <Logo h={32} />
            </div>
            {side}
          </aside>
        </div>
      )}
      <div className="flex-1 min-w-0">
        <header
          className="flex items-center justify-between px-5 lg:px-10 py-3 sticky top-0 z-30"
          style={{ background: "var(--bg)" }}
        >
          <button
            className="lg:hidden btn2 !p-2"
            onClick={() => setNb(true)}
            aria-label="Buka menu"
          >
            <I n="list" />
          </button>
          <span className="hidden lg:block"></span>
          <div className="flex items-center gap-2 relative">
            <ThemeToggle />
            <button
              className="btn2 !p-2 relative"
              onClick={() => {
                setBell(!bell);
                setPf(false);
              }}
              aria-label="Notifikasi"
            >
              <I n="bell" />
              <i className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-lime border border-[var(--sf)]"></i>
            </button>
            <button
              className="w-10 h-10 rounded-full grid place-items-center font-bold text-white"
              style={{ background: "linear-gradient(135deg,#03B0AC,#05B0DD)" }}
              onClick={() => {
                setPf(!pf);
                setBell(false);
              }}
              aria-label="Menu akun"
            >
              {admin ? "A" : "U"}
            </button>
            {bell && (
              <Card c="absolute right-0 top-12 w-80 p-2 shadow-xl pop z-50">
                {MSG.map((m) => (
                  <p key={m} className="text-sm p-3 rounded-lg hover:tn">
                    {m}
                  </p>
                ))}
              </Card>
            )}
            {pf && (
              <Card c="absolute right-0 top-12 w-52 p-2 shadow-xl pop z-50">
                <p className="px-3 py-2 text-sm">
                  <b>{admin ? "Pengelola Inovasi" : "Nama pengguna"}</b>
                  <br />
                  <span className="mt">{admin ? "10001" : "12345"}</span>
                </p>
                <button className="nav" onClick={() => go("login")}>
                  Keluar
                </button>
              </Card>
            )}
          </div>
        </header>
        <main className="px-5 lg:px-10 pb-16 pt-2">{P[pg]}</main>
      </div>
      {tt && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-xl px-5 py-3 text-sm font-semibold pop"
          style={{
            background: "#0A3D47",
            color: "#fff",
            borderLeft: "4px solid #DCE020",
          }}
        >
          {tt}
        </div>
      )}
    </div>
  );
}

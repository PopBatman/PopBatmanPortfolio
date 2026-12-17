"use client";
import {
  useSyncExternalStore,
  useState,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Globe } from "./globe";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
function subscribe(update: () => void) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  window.addEventListener("hashchange", update);
  motion.addEventListener("change", update);
  return () => {
    window.removeEventListener("hashchange", update);
    motion.removeEventListener("change", update);
  };
}
function snapshot() {
  return (
    location.hash + "|" + matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
type Page = { id: string; title: string; body: ReactNode };
export function Retro({ pages }: { pages: Page[] }) {
  const [hash, reduced] = useSyncExternalStore(
    subscribe,
    snapshot,
    () => "|true",
  ).split("|");
  const index = pages.findIndex((p) => "#" + p.id === hash);
  const page = pages[index];
  const next = pages[(index + 1) % pages.length];
  const [small, setSmall] = useState(false);
  const [stop, setStop] = useState(false);
  const paused = stop || reduced === "true";
  const heading = useRef<HTMLHeadingElement>(null);
  const last = useRef(index);
  useEffect(() => {
    if (last.current !== index) {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      last.current = index;
    }
  }, [index]);
  return (
    <main
      className={"retro" + (paused ? " still" : "")}
      style={
        { "--sheet": "url(" + base + "/retro/sheet.webp)" } as CSSProperties
      }
    >
      <div id="sky" aria-hidden="true">
        {Array.from({ length: 280 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 137.51) % 100) + "%",
              top: ((i * i * 1.4723) % 100) + "%",
              animationDelay: (-i % 5) + "s",
              fontSize: i % 21 ? 16 : 24,
            }}
          >
            {i % 21 ? "·" : "✦"}
          </i>
        ))}
      </div>
      <div className="wrap" style={{ maxWidth: small ? 640 : undefined }}>
        <header>
          <a href="#accueil" aria-label="Paul sur le Web — Accueil">
            <span className="sprite logo" />
          </a>
          <div>Paul Wattellier • Développeur Full Stack</div>
        </header>
        <hr />
        {!page ? (
          <div id="home">
            <Globe
              reduced={reduced === "true"}
              paused={paused}
              toggle={() => setStop(!stop)}
            />
            <div>
              <h1 ref={heading} tabIndex={-1}>
                Bienvenue dans mon univers !
              </h1>
              <nav>
                {pages.slice(0, 6).map((p) => (
                  <a key={p.id} href={"#" + p.id}>
                    {p.title}
                    {p.id === "projets" && (
                      <>
                        {" "}
                        <span className="sprite new" />
                      </>
                    )}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        ) : (
          <article key={page.id}>
            <a href="#accueil">◀ Accueil</a>
            <h1 ref={heading} tabIndex={-1}>
              {page.title}
            </h1>
            {page.body}
            <small>
              <a href={"#" + next.id}>{next.title} ▶</a>
            </small>
          </article>
        )}
        <hr />
        <footer>
          <a href="#contact">
            <span className="sprite mail" /> Contact
          </a>
          <Counter />
          <button
            className="link"
            aria-pressed={small}
            onClick={() => setSmall(!small)}
          >
            <span className="sprite wire" /> {small ? "Agrandir" : "640 × 480"}
          </button>
        </footer>
        <address>Retour au 1er juillet 1995</address>
        <aside>
          <a href={base + "/bureau/"}>Version bureau</a>
          {reduced !== "true" && (
            <>
              {" "}
              ·{" "}
              <button className="toggle" onClick={() => setStop(!stop)}>
                {stop ? "Relancer" : "Pause"}
              </button>
            </>
          )}
        </aside>
      </div>
    </main>
  );
}
function Counter() {
  const [count, setCount] = useState<number | null>(null);
  const visited = useRef(false);
  useEffect(() => {
    if (visited.current) return;
    visited.current = true;
    try {
      const n = Number(localStorage.getItem("retro.visits") || 0) + 1;
      localStorage.setItem("retro.visits", String(n));
      queueMicrotask(() => setCount(n));
    } catch {
      /* Storage is optional. */
    }
  }, []);
  return (
    <span>
      Visites locales :{" "}
      <output>{count === null ? "–" : String(count).padStart(6, "0")}</output>
    </span>
  );
}
export function PrintCV() {
  return (
    <p>
      <button onClick={() => window.print()}>
        Imprimer ou enregistrer en PDF
      </button>
    </p>
  );
}
type Note = { name: string; message: string; date: string };
export function Guestbook() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [status, setStatus] = useState("");
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("retro.notes") || "[]");
      if (Array.isArray(data))
        queueMicrotask(() =>
          setNotes(
            data.filter(
              (n) =>
                n &&
                [n.name, n.message, n.date].every((v) => typeof v === "string"),
            ),
          ),
        );
    } catch {
      /* Use memory only. */
    }
  }, []);
  return (
    <>
      <aside>
        Les messages restent dans ce navigateur. Ils ne sont pas envoyés à Paul.
      </aside>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const data = new FormData(form);
          const name = String(data.get("name")).trim(),
            message = String(data.get("message")).trim();
          if (!name || !message) {
            setStatus("Merci de remplir les deux champs.");
            return;
          }
          const list = [
            { name, message, date: new Date().toLocaleDateString("fr-FR") },
            ...notes,
          ];
          setNotes(list);
          try {
            localStorage.setItem("retro.notes", JSON.stringify(list));
            setStatus("Merci pour ta signature !");
          } catch {
            setStatus("Signature temporaire, stockage indisponible.");
          }
          form.reset();
        }}
      >
        <label>
          Pseudo
          <input name="name" required maxLength={36} />
        </label>
        <label>
          Ton petit mot
          <textarea name="message" rows={3} maxLength={500} required />
        </label>
        <button>Signer le livre</button>
      </form>
      <p role="status">{status}</p>
      {notes.map((n, i) => (
        <section key={i}>
          <b>
            {n.name} · {n.date}
          </b>
          <p>{n.message}</p>
        </section>
      ))}
    </>
  );
}

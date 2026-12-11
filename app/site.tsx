"use client";
import { contacts, status } from "./store";
import { useState, useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Menu,
  X,
  MessageCircle,
  Copy,
  Camera,
  Navigation,
} from "lucide-react";
import { pages, address, maps, waze, brands, services } from "./data";
import gsap from "gsap";
const nav = [
  "pneus",
  "rodas",
  "servicos",
  "galeria",
  "nossa-loja",
  "como-chegar",
];
const names = [
  "Pneus",
  "Rodas",
  "Serviços",
  "Galeria",
  "Nossa loja",
  "Como chegar",
];
const slides = [
  ["hero", "Performance em", "cada quilômetro", "Explorar pneus", "pneus"],
  ["rim", "Seu estilo em", "cada detalhe", "Explorar rodas", "rodas"],
  ["tread", "Precisão em", "cada curva", "Ver serviços", "servicos"],
];
const gallery = [
  "Passeio",
  "Alta performance",
  "Elétricos",
  "Utilitários",
  "Rodas",
  "Detalhes",
  "Liga leve",
  "Acabamento diamantado",
];
const pics = [9, 10, 11, 13, 14, 23, "rim", "hero"];
const link = (s: string) => "/" + s + "/";
function Logo() {
  return (
    <a href="/">
      <img
        className="logo"
        src="/logo.jpg"
        alt="Espantalho – Loja Djalma Batista"
      />
    </a>
  );
}
function Quote({ item, initial }: { item: string; initial: number }) {
  const [mode, set] = useState(initial),
    [info, I] = useState(""),
    [qty, Q] = useState(""),
    [extra, E] = useState(""),
    [copied, C] = useState(false);
  const tire = item.startsWith("Pneu"),
    service = !tire && !item.startsWith("Rodas");
  const msg = [
    "Olá, Espantalho Djalma Batista! Vim pelo site.",
    "Gostaria de consultar " + item + ".",
    info && (tire && !mode ? "Medida: " : "Veículo: ") + info,
    qty && "Quantidade: " + qty,
    tire &&
      mode === 2 &&
      "Preciso de ajuda com a medida. Posso enviar uma foto?",
    extra,
    "Podem confirmar valores, disponibilidade e horário de atendimento?",
  ]
    .filter(Boolean)
    .join("\n");
  return (
    <>
      <div className="eyebrow">Orçamento • Djalma Batista</div>
      <h2>{item}</h2>
      {tire && (
        <div className="tabs">
          {["Por medida", "Por veículo", "Não sei a medida"].map((t, i) => (
            <button
              key={t}
              aria-pressed={mode === i}
              onClick={() => {
                set(i);
                I("");
              }}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      {mode === 2 ? (
        <p>
          Procure na lateral do pneu uma sequência como 205/55 R16. Se preferir,
          envie uma foto da lateral na conversa do WhatsApp.
        </p>
      ) : (
        <label>
          {tire && !mode ? "Medida do pneu" : "Modelo e ano do veículo"}
          <input
            maxLength={64}
            value={info}
            onChange={(e) => I(e.target.value)}
            placeholder={tire && !mode ? "Ex. 205/55 R16" : "Ex. Corolla 2022"}
          />
        </label>
      )}
      {!service && (
        <label>
          Quantidade
          <input
            type="text"
            inputMode="numeric"
            value={qty}
            onChange={(e) => Q(e.target.value.replace(/\D/g, "").slice(0, 2))}
            placeholder="Ex. 4"
          />
        </label>
      )}
      <label>
        {service ? "Preferência de dia e horário" : "Observação opcional"}
        <input
          value={extra}
          maxLength={130}
          onChange={(e) => E(e.target.value)}
          placeholder={
            service ? "Ex. Terça pela manhã" : "Ex. Quero incluir alinhamento"
          }
        />
      </label>
      <details>
        <summary>Revisar mensagem</summary>
        <p className="review">{msg}</p>
      </details>
      <a
        className="btn"
        target="_blank"
        rel="noopener noreferrer"
        href={
          "https://wa.me/" + contacts[0] + "?text=" + encodeURIComponent(msg)
        }
      >
        <MessageCircle />
        Abrir WhatsApp
      </a>
      <button
        className="copy"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(msg);
            C(true);
            setTimeout(() => C(false), 1800);
          } catch {
            window.prompt("Copie a mensagem", msg);
          }
        }}
      >
        <Copy size={16} />
        {copied ? "Copiado" : "Copiar"}
      </button>
      <small>
        Você confirma o envio no WhatsApp. A equipe verifica preços e
        disponibilidade.
      </small>
    </>
  );
}
export default function Site({ id }: { id: string }) {
  const [hours, H] = useState("");
  useEffect(() => {
    H(status());
    const t = setInterval(() => H(status()), 30000);
    return () => clearInterval(t);
  }, []);
  const [slide, S] = useState(0),
    [menu, M] = useState(false),
    [query, U] = useState("Pneus"),
    [photo, P] = useState(-1),
    [sticky, T] = useState(false);
  const [initial, init] = useState(0),
    [rev, R] = useState(0);
  const dlg = useRef<HTMLDialogElement>(null);
  const quote = (q = "Pneus", start = 0) => {
    init(start);
    R((r) => r + 1);
    U(q);
    P(-1);
    M(false);
    dlg.current?.showModal();
  };
  const [, a, b, label, url] = slides[slide];
  const [title, desc] = pages[id];
  const brand = brands.findIndex((v) => id === "pneus/" + v.toLowerCase());
  const service = services.find((s) => id === "servicos/" + s[0]);
  useEffect(() => {
    const f = () => T(scrollY > 60);
    f();
    addEventListener("scroll", f);
    return () => removeEventListener("scroll", f);
  }, []);

  const [paused, stop] = useState(false),
    [group, G] = useState(id.startsWith("rodas") ? 1 : 0);
  const touch = useRef(0);
  const wheel = id.startsWith("rodas"),
    tire = id.startsWith("pneus");
  const subject =
    brand >= 0
      ? "Pneus " + brands[brand]
      : wheel
        ? "Rodas de liga leve"
        : tire
          ? "Pneus"
          : service?.[1] || "atendimento";
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) stop(true);
  }, []);
  useEffect(() => {
    if (id || paused || menu) return;
    const t = setInterval(() => {
      if (
        !document.hidden &&
        !document.querySelector(".heroLinks:focus-within, .heroLinks:hover") &&
        !dlg.current?.open &&
        scrollY < innerHeight * 0.85
      )
        S((n) => (n + 1) % 3);
    }, 6200);
    return () => clearInterval(t);
  }, [slide, id, paused, menu]);
  useEffect(() => {
    if (!id && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const tween = gsap.fromTo(
        ".intro h1",
        { opacity: 0.2, y: 14 },
        { opacity: 1, y: 0, duration: 0.65 },
      );
      return () => {
        tween.kill();
      };
    }
  }, [slide, id]);
  const show = (i: number) => {
    P(i);
    dlg.current?.showModal();
  };
  return (
    <>
      <header className={id || sticky || menu ? "solid" : ""}>
        <Logo />
        <nav className={menu ? "open" : ""}>
          {nav.map((s, i) => (
            <a key={s} href={link(s)}>
              {names[i]}
            </a>
          ))}
        </nav>
        <button className="chat" onClick={() => quote(subject)}>
          <MessageCircle size={18} />
          WhatsApp
        </button>
        <button
          aria-label="Menu"
          aria-expanded={menu}
          className="toggle"
          onClick={() => M(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        {!id ? (
          <section
            className={"hero" + (paused ? " paused" : "")}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 65) S((slide + (dx < 0 ? 1 : 2)) % 3);
            }}
          >
            {slides.map(([src], i) => (
              <img
                key={src}
                className={"heroPic" + (i === slide ? " active" : "")}
                alt=""
                src={"/" + src + ".webp"}
                fetchPriority={i ? "low" : "high"}
              />
            ))}
            <div className="intro">
              <div className="eyebrow">Djalma Batista • Manaus, AM</div>
              <h1>
                {a}
                <br />
                {b}
                <em>.</em>
              </h1>
              <div className="heroLinks">
                <a className="explore" href={link(url)}>
                  {label}
                </a>
                <button
                  className="request"
                  onClick={() =>
                    quote(["Pneus", "Rodas", "Serviços automotivos"][slide])
                  }
                >
                  Solicitar orçamento
                </button>
              </div>
            </div>
          </section>
        ) : (
          <section className="mast">
            <img
              alt=""
              src={
                "/" +
                (wheel
                  ? "rim"
                  : tire
                    ? "tread"
                    : id === "galeria"
                      ? "rim"
                      : "hero") +
                ".webp"
              }
            />
            <div>
              <div className="crumb">
                <a href="/">Início</a>
                {id.includes("/") && (
                  <>
                    {" "}
                    /{" "}
                    <a href={link(id.split("/")[0])}>
                      {names[nav.indexOf(id.split("/")[0])]}
                    </a>
                  </>
                )}{" "}
                / Djalma Batista
              </div>
              <h1>
                {title}
                <em>.</em>
              </h1>
              {!["privacidade", "termos"].includes(id) && <p>{desc}</p>}
              {(wheel ||
                tire ||
                service ||
                id === "contato" ||
                id === "nossa-loja") && (
                <button className="btn" onClick={() => quote(subject)}>
                  {tire
                    ? "Cotar pneus"
                    : wheel
                      ? "Cotar rodas"
                      : "Falar com a equipe"}
                </button>
              )}
            </div>
          </section>
        )}
        {["privacidade", "termos"].includes(id) && (
          <section className="wrap">
            <p>{desc}</p>
          </section>
        )}
        {!id && (
          <>
            <section className="story" aria-labelledby="unit">
              <div>
                <div className="eyebrow">Espantalho Pneus</div>
                <h2 id="unit">
                  Av. Djalma Batista, 369<em>.</em>
                </h2>
                <p>Parque Dez de Novembro · Manaus, AM</p>
              </div>
              <div className="unitLinks">
                <a href="/nossa-loja/">Conheça a unidade</a>
                <a href={maps} target="_blank" rel="noopener noreferrer">
                  <MapPin size={18} />
                  Traçar rota
                </a>
              </div>
            </section>
            <section className="collection">
              <h2>
                Pneus e rodas<em>.</em>
              </h2>
              <p>Explore as linhas e consulte a disponibilidade na unidade.</p>
              <div className="pair">
                {["Pneus", "Rodas"].map((v, i) => (
                  <a key={v} href={link(nav[i])}>
                    <img
                      loading="lazy"
                      src={i ? "/rim.webp" : "/tread.webp"}
                      alt=""
                    />
                    <h2>
                      {v}
                      <small>Explorar coleção</small>
                    </h2>
                  </a>
                ))}
              </div>
            </section>
          </>
        )}
        {(id === "pneus" || id === "orcamento") && (
          <section className="finder">
            <h2>
              {id === "pneus"
                ? "Como prefere consultar?"
                : "O que você procura?"}
            </h2>
            <div>
              {(id === "pneus"
                ? ["Sei a medida", "Sei o veículo", "Preciso de ajuda"]
                : ["Pneus", "Rodas", "Alinhamento", "Troca de óleo"]
              ).map((v, i) => (
                <button
                  key={v}
                  onClick={() =>
                    id === "pneus" ? quote("Pneus", i) : quote(v)
                  }
                >
                  <span>
                    {v}
                    {id === "pneus" && (
                      <small>
                        {
                          [
                            "Ex. 205/55 R16",
                            "Modelo e ano",
                            "Onde ver a medida",
                          ][i]
                        }
                      </small>
                    )}
                  </span>
                  <ChevronRight size={20} />
                </button>
              ))}
            </div>
          </section>
        )}
        {id === "pneus" && (
          <section className="wrap brands">
            <div className="eyebrow">Catálogo</div>
            <h2>Marcas da rede</h2>
            <div className="grid">
              {brands.map((v, i) => (
                <a href={link("pneus/" + v.toLowerCase())} key={v}>
                  <img src={"/" + (i + 2) + ".webp"} alt={v} />
                  <span>
                    Ver {v}
                    <ChevronRight size={18} />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
        {brand >= 0 && (
          <section className="brandDetail">
            <img src={"/" + (brand + 2) + ".webp"} alt={brands[brand]} />
            <div>
              <div className="eyebrow">{brands[brand]}</div>
              <h2>Qual é a medida?</h2>
              <p>
                Procure na lateral do pneu uma sequência como 205/55 R16. Se
                preferir, informe o veículo ou envie uma foto na conversa.
              </p>
              <div className="actions">
                <button className="btn" onClick={() => quote(subject)}>
                  Consultar pelo WhatsApp
                </button>
                <a href="/pneus/">Outras marcas</a>
              </div>
            </div>
          </section>
        )}
        {wheel && (
          <section className="brandDetail">
            <img src="/14.webp" alt="Detalhe do acabamento da roda" />
            <div>
              <div className="eyebrow">Rodas de liga leve</div>
              <h2>Qual aro você procura?</h2>
              <div className="actions">
                {[15, 16, 17, 18, 19, 20].map((n) => (
                  <button
                    className="aro"
                    key={n}
                    onClick={() => quote("Rodas aro " + n)}
                  >
                    {n}″
                  </button>
                ))}
              </div>
              {id === "rodas" ? (
                <a className="more" href="/rodas/liga-leve/">
                  Ver rodas de liga leve
                </a>
              ) : (
                <button className="more" onClick={() => quote(subject)}>
                  Consultar outro aro
                </button>
              )}
            </div>
          </section>
        )}
        {(!id || id === "galeria" || wheel) && (
          <section className="showcase">
            <div className="banner">
              <h2>
                {id === "galeria" ? "Explore por categoria" : "Galeria"}
                <em>.</em>
              </h2>
              <div className="tabs">
                {["Veículos", "Rodas"].map((v, i) => (
                  <button
                    key={v}
                    aria-pressed={group === i}
                    onClick={() => G(i)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <div className="mosaic" key={group}>
              {[0, 1, 2, 3].map((k) => {
                const i = k + group * 4;
                return (
                  <button key={i} onClick={() => show(i)}>
                    <img loading="lazy" src={"/" + pics[i] + ".webp"} alt="" />
                    <span>{gallery[i]}</span>
                  </button>
                );
              })}
            </div>
          </section>
        )}
        {(!id || id === "servicos" || service) && (
          <section className="wrap workshop">
            <div className="eyebrow">Oficina</div>
            <h2>{service ? "Outros serviços" : "Serviços na Djalma"}</h2>
            {services
              .filter((s) => s !== service)
              .map(([k, n, d]) => (
                <a className="row" key={k} href={link("servicos/" + k)}>
                  <strong>{n}</strong>
                  <span>{d}</span>
                  <ChevronRight />
                </a>
              ))}
            <button className="more" onClick={() => quote("outros serviços")}>
              Consultar outros serviços
            </button>
          </section>
        )}
        {!["privacidade", "termos"].includes(id) && (
          <section className="wrap dark">
            <div className="eyebrow">Manaus • Amazonas</div>
            <h2>Espantalho Pneus</h2>
            <p>
              {address}
              <br />
              CEP 69050-010
            </p>
            {hours && <p>{hours}</p>}
            <div className="actions">
              <a className="btn" href={maps}>
                <MapPin />
                Google Maps
              </a>
              <a className="btn ghost" href={waze}>
                <Navigation />
                Waze
              </a>
              <button onClick={() => quote("o horário de funcionamento")}>
                Consultar horários
              </button>
              <button
                onClick={() =>
                  navigator.clipboard
                    .writeText(address)
                    .then(() => alert("Endereço copiado"))
                    .catch(() => prompt("Copie o endereço", address))
                }
              >
                Copiar endereço
              </button>
            </div>
          </section>
        )}
      </main>
      <footer>
        <Logo />
        <a href="/contato/">Contato</a>
        <a href="/privacidade/">Privacidade</a>
        <a href="/termos/">Termos de uso</a>
        <a href="https://www.instagram.com/espantalhopneusdjalma/">
          <Camera size={18} /> Instagram
        </a>
      </footer>
      <dialog
        className={photo >= 0 ? "lightbox" : "sheet"}
        ref={dlg}
        onClick={(e) => {
          if (
            e.target === dlg.current &&
            e.clientX < dlg.current.getBoundingClientRect().left
          )
            dlg.current.close();
        }}
        onKeyDown={(e) => {
          if (photo >= 0 && e.key.startsWith("Arrow"))
            P((photo + (e.key === "ArrowLeft" ? 7 : 1)) % 8);
        }}
      >
        <button
          className="close"
          aria-label="Fechar"
          onClick={() => dlg.current?.close()}
        >
          <X />
        </button>
        {photo >= 0 ? (
          <>
            <h2>{gallery[photo]}</h2>
            <img
              className="product"
              src={"/" + pics[photo] + ".webp"}
              alt={gallery[photo]}
            />
            <div className="actions">
              <button aria-label="Anterior" onClick={() => P((photo + 7) % 8)}>
                <ChevronLeft />
              </button>
              <button aria-label="Próxima" onClick={() => P((photo + 1) % 8)}>
                <ChevronRight />
              </button>
              <button
                className="btn"
                onClick={() => quote("opções da galeria – " + gallery[photo])}
              >
                Consultar opções
              </button>
            </div>
          </>
        ) : (
          <Quote initial={initial} key={rev} item={query} />
        )}
      </dialog>
    </>
  );
}

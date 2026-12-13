"use client";
import { useMotion, Reviews } from "./motion";
import { contacts, status, loja } from "./store";
import { useState, useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  X,
  MessageCircle,
  Copy,
} from "lucide-react";
import { pages, brands, services } from "./data";
import { Search, Makers, Workshop, Location, chat, external } from "./sales";
import { Trust, LocationMap, StoreInfo, ServiceInfo } from "./details";
import { serviceImages } from "./data";
import { Media, RealImage } from "./media";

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
  ["roda-porsche", "Seu estilo em", "cada detalhe", "Explorar rodas", "rodas"],
  ["pista", "Precisão em", "cada curva", "Ver serviços", "servicos"],
  ["gt3", "Na direção", "certa", "Explorar pneus", "pneus"],
];
const mobileSlides = [
  ["compartilhar", "Pneus e rodas", "em Manaus"],
  ["roda-porsche-mobile", "Rodas de", "liga leve"],
  ["pista-mobile", "Alinhamento e", "troca de óleo"],
  ["gt3-mobile"],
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
function Logo({ lazy = false }: { lazy?: boolean }) {
  return (
    <a href="/">
      <img
        className="logo"
        loading={lazy ? "lazy" : "eager"}
        src="/logo.webp"
        width={400}
        height={140}
        alt="Espantalho – Loja Djalma Batista"
      />
    </a>
  );
}
function BrandOpening() {
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    const dismiss = () => setPlaying(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Tab") dismiss();
    };
    if (
      scrollY > 0 ||
      location.hash ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      dismiss();
      return;
    }
    try {
      const navigation = performance.getEntriesByType("navigation")[0] as
        PerformanceNavigationTiming | undefined;
      if (
        sessionStorage.getItem("espantalho-opening") &&
        navigation?.type !== "reload"
      ) {
        dismiss();
        return;
      }
      sessionStorage.setItem("espantalho-opening", "1");
    } catch {
      /* A abertura também funciona sem armazenamento local. */
    }
    const timer = window.setTimeout(dismiss, 2600);
    window.addEventListener("scroll", dismiss, { passive: true, once: true });
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", dismiss);
      window.removeEventListener("keydown", onKey);
    };
  }, [playing]);
  if (!playing) return null;
  return (
    <button
      className="brandOpening"
      aria-label="Pular abertura da Espantalho"
      onClick={() => setPlaying(false)}
      onAnimationEnd={(event) => {
        if (event.animationName === "brandFade") setPlaying(false);
      }}
    >
      <span className="litBadge">
        <img
          src="/logo.webp"
          alt=""
          width={400}
          height={140}
          fetchPriority="high"
        />
      </span>
      <span className="skipOpening">Pular abertura ›</span>
    </button>
  );
}

function Quote({
  item,
  initial,
  value,
}: {
  item: string;
  initial: number;
  value: string;
}) {
  const [mode, set] = useState(initial),
    [info, I] = useState(value),
    [qty, Q] = useState(""),
    [extra, E] = useState(""),
    [copied, C] = useState(false);
  const tire = item.startsWith("Pneu"),
    service = !tire && !item.startsWith("Rodas");
  const [added, add] = useState<string[]>([]);
  const choices = ["Pneus", "Rodas", ...services.map((s) => s[1])].filter(
    (n) => !item.startsWith(n),
  );
  const single = [
    "Olá, Espantalho Djalma Batista! Vim pelo site.",
    "Gostaria de consultar " + item + ".",
    info && (tire && !mode ? "Medida: " : "Veículo: ") + info,
    qty && "Quantidade: " + qty,
    tire &&
      mode === 2 &&
      "Preciso de ajuda com a medida. Posso enviar uma foto?",
    extra,
    "Podem confirmar valores, disponibilidade e horário de atendimento?",
  ].filter(Boolean);
  const msg = added.length
    ? [
        single[0],
        "Gostaria de cotar os seguintes itens:",
        "1. " + [item, ...single.slice(2, -1)].join(" — "),
        ...added.map((v, i) => i + 2 + ". " + v),
        single[single.length - 1],
      ].join("\n")
    : single.join("\n");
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
                if (i === mode) return;
                set(i);
                I(i === initial ? value : "");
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
      <details className="extras">
        <summary>
          Adicionar itens {added.length > 0 && "(" + added.length + ")"}
        </summary>
        <fieldset>
          <legend>Incluir na mesma cotação</legend>
          {choices.map((n) => (
            <label key={n}>
              <input
                type="checkbox"
                checked={added.includes(n)}
                onChange={(e) =>
                  add(
                    e.target.checked
                      ? [...added, n]
                      : added.filter((v) => v !== n),
                  )
                }
              />
              {n}
            </label>
          ))}
        </fieldset>
      </details>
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
  useMotion(id);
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
  const [preset, setPreset] = useState("");
  const quote = (q = "Pneus", start = 0, value = "") => {
    setPreset(value);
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

  const [ready, preloadSlides] = useState(false);
  useEffect(() => {
    if (id) return;
    const timer = setTimeout(() => preloadSlides(true), 3500);
    return () => clearTimeout(timer);
  }, [id]);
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
        S((n) => (n + 1) % slides.length);
    }, 6200);
    return () => clearInterval(t);
  }, [slide, id, paused, menu]);
  useEffect(() => {
    if (!id && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let alive = true;
      let cancel = () => {};
      if (slide !== 0 || performance.now() > 3500)
        import("gsap").then(({ gsap }) => {
          if (!alive) return;
          const tween = gsap.fromTo(
            ".intro h1",
            { opacity: 0.3, y: 10 },
            { opacity: 1, y: 0, duration: 0.18 },
          );
          cancel = () => {
            tween.kill();
          };
        });
      return () => {
        alive = false;
        cancel();
      };
    }
  }, [slide, id]);
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>("#principal");
    const services = nav?.querySelector<HTMLDetailsElement>("details");
    const close = () => {
      M(false);
      if (services) services.open = false;
    };
    const outside = (e: Event) => {
      if (!(e.target as Element)?.closest?.("header")) close();
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (services?.open) {
        services.open = false;
        services.querySelector("summary")?.focus();
      } else if (menu) {
        close();
        document.querySelector<HTMLButtonElement>(".toggle")?.focus();
      }
    };
    if (menu) nav?.querySelector("a")?.focus();
    document.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", esc);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [menu]);
  useEffect(() => {
    function track(e: MouseEvent) {
      const el = (e.target as Element)?.closest?.("a,button");
      if (!el) return;
      const href = el.getAttribute("href") || "";
      const action = href.startsWith("https://wa.me/")
        ? "whatsapp"
        : href.startsWith("https://www.google.com/maps/")
          ? "google_maps"
          : href.startsWith("https://www.waze.com/")
            ? "waze"
            : el.hasAttribute("data-copy-address")
              ? "copiar_endereco"
              : el.closest(".lookup form")
                ? "busca_pneus"
                : href.startsWith("/servicos/") || el.closest(".job")
                  ? "interesse_servico"
                  : /^\/(pneus|rodas)\//.test(href) || el.closest(".mosaic")
                    ? "interesse_produto"
                    : el.matches(".request,.dock,button.btn")
                      ? "orcamento"
                      : "";
      if (!action) return;
      const w = window as Window & {
        gtag?: (...args: unknown[]) => void;
        dataLayer?: Record<string, string>[];
      };
      const payload = { acao: action, pagina: location.pathname };
      if (typeof w.gtag === "function")
        w.gtag("event", "contato_loja", payload);
      else if (Array.isArray(w.dataLayer))
        w.dataLayer.push({ event: "contato_loja", ...payload });
    }
    document.addEventListener("click", track, true);
    return () => document.removeEventListener("click", track, true);
  }, []);
  const show = (i: number, button: HTMLElement) => {
    const rect = button.getBoundingClientRect();
    dlg.current?.style.setProperty(
      "--origin",
      rect.left + rect.width / 2 + "px " + (rect.top + rect.height / 2) + "px",
    );
    P(i);
    dlg.current?.showModal();
  };
  return (
    <>
      {!id && <BrandOpening />}
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className={id || sticky || menu ? "solid" : ""}>
        <Logo />
        <nav
          id="principal"
          aria-label="Menu principal"
          className={menu ? "open" : ""}
        >
          {nav.map((s, i) =>
            s === "servicos" ? (
              <details className="navServices" key={s}>
                <summary>Serviços</summary>
                <div>
                  <a href="/servicos/">Todos os serviços</a>
                  {services.map(([k, n]) => (
                    <a key={k} href={"/servicos/" + k + "/"}>
                      {n}
                    </a>
                  ))}
                </div>
              </details>
            ) : (
              <a
                key={s}
                aria-current={id.split("/")[0] === s ? "page" : undefined}
                href={link(s)}
              >
                {names[i]}
              </a>
            ),
          )}
        </nav>
        <a
          className="chat"
          {...external}
          href={chat(
            subject === "atendimento"
              ? "Gostaria de falar com a equipe."
              : "Gostaria de consultar " + subject + ".",
          )}
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
        <button
          aria-controls="principal"
          aria-label={menu ? "Fechar menu" : "Menu"}
          aria-expanded={menu}
          className="toggle"
          onClick={() => M(!menu)}
        >
          <i aria-hidden="true" />
        </button>
      </header>
      <main id="conteudo">
        <noscript>
          <a
            className="fallback"
            href={chat("Gostaria de solicitar um orçamento.")}
          >
            Solicitar orçamento pelo WhatsApp ↗
          </a>
        </noscript>
        {!id ? (
          <section
            className={"hero" + (paused ? " paused" : "")}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 65)
                S((slide + (dx < 0 ? 1 : slides.length - 1)) % slides.length);
            }}
          >
            {slides.map(([src], i) =>
              i === 0 || ready || slide === i ? (
                <picture key={src}>
                  <source
                    media="(max-width: 700px)"
                    width={810}
                    height={1440}
                    srcSet={"/" + mobileSlides[i][0] + ".webp"}
                  />
                  <img
                    className={"heroPic" + (i === slide ? " active" : "")}
                    alt={
                      [
                        "Roda dianteira de um Porsche cinza sob luz dourada",
                        "Roda prateada de cinco raios com o brasão da Porsche",
                        "Porsche 911 branco de competição fazendo uma curva em Road Atlanta",
                        "Porsche 911 GT3 preto com faixa dourada sobre o capô",
                      ][i]
                    }
                    aria-hidden={i !== slide}
                    width={1920}
                    height={1080}
                    src={"/" + src + ".webp"}
                    fetchPriority={i ? "low" : "high"}
                  />
                </picture>
              ) : null,
            )}
            <button className="skip" onClick={() => stop(!paused)}>
              {paused ? "Retomar slides" : "Pausar slides"}
            </button>
            <div className="intro">
              <div className="eyebrow">
                <b className="stripes" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </b>
                <span className="wideText">Djalma Batista • Manaus, AM</span>
                <span className="compactText">Espantalho · Djalma Batista</span>
              </div>
              <h1 key={slide}>
                <span>
                  <b>{a}</b>
                </span>{" "}
                <span>
                  <b>
                    {b}
                    <em>.</em>
                  </b>
                </span>
              </h1>
              <p>
                Pneus, rodas e serviços automotivos em Manaus. Encontre a opção
                ideal para o seu veículo.
              </p>
              <div className="heroLinks">
                <a className="explore btn ghost" href={link(url)}>
                  {label}
                </a>
                <button
                  className="request btn"
                  onClick={() =>
                    slide === 2
                      ? window.location.assign("/orcamento/")
                      : quote(slide === 1 ? "Rodas" : "Pneus")
                  }
                >
                  Solicitar orçamento
                </button>
              </div>
            </div>
          </section>
        ) : (
          <section className="mast" data-route={id}>
            <Media
              above
              name={
                service
                  ? serviceImages[service[0]]
                  : id === "servicos"
                    ? "23"
                    : wheel
                      ? "rim"
                      : tire
                        ? "tread"
                        : id === "galeria"
                          ? "tread"
                          : "hero"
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
              <h1>{title}</h1>
              {!["privacidade", "termos"].includes(id) && <p>{desc}</p>}
              {(wheel || tire || service) && (
                <button className="btn" onClick={() => quote(subject)}>
                  {tire
                    ? "Cotar pneus"
                    : wheel
                      ? "Cotar rodas"
                      : "Solicitar orçamento"}
                </button>
              )}
              {(id === "contato" || id === "nossa-loja") && (
                <a
                  className="btn talk"
                  {...external}
                  href={chat("Gostaria de falar com a equipe.")}
                >
                  Falar com a equipe
                </a>
              )}
            </div>
          </section>
        )}
        {!id && <Trust />}
        {service && <ServiceInfo slug={service[0]} />}
        {id === "nossa-loja" && (
          <>
            {loja.fotos.recepcao && loja.fotos.miniaturas && (
              <section className="wrap lounge">
                <div className="eyebrow">Djalma Batista</div>
                <h2>
                  Uma pausa entre carros<em>.</em>
                </h2>
                <div className="interiors">
                  <RealImage slot="recepcao" />
                  <RealImage slot="miniaturas" />
                  <RealImage slot="decoracao" />
                </div>
                <p>
                  Na recepção, uma coleção de miniaturas acompanha quem espera
                  pelo carro.
                </p>
              </section>
            )}
            <StoreInfo />
            <RealImage slot="equipe" />
          </>
        )}
        {["privacidade", "termos"].includes(id) && (
          <section className="wrap">
            <p>{desc}</p>
            {id === "termos" && (
              <div className="credits">
                <h2>Créditos das fotos</h2>
                <p>
                  <a href="https://commons.wikimedia.org/wiki/File:Porsche_911_wheel_up_(50325456517).jpg">
                    Porsche 911 wheel up
                  </a>{" "}
                  — Osajus Photography ·{" "}
                  <a href="https://creativecommons.org/licenses/by/2.0/">
                    CC BY 2.0
                  </a>{" "}
                  (Wikimedia Commons, recortes para celular e desktop).
                </p>
                <p>
                  Fotos ilustrativas de outros locais, redimensionadas e
                  convertidas para WebP com enquadramento responsivo. Cada foto
                  mantém a licença indicada.
                </p>
                <p>
                  <a href="https://commons.wikimedia.org/wiki/File:2021_Black_Porsche_911_GT3_992_HCC21.jpg">
                    2021 Black Porsche 911 GT3 992 HCC21
                  </a>{" "}
                  — MrWalkr ·{" "}
                  <a href="https://creativecommons.org/licenses/by-sa/4.0/">
                    CC BY-SA 4.0
                  </a>{" "}
                  (Wikimedia Commons, recortes para celular e desktop).
                </p>
                <p>
                  <a href="https://commons.wikimedia.org/wiki/File:Porsche_wheel.jpg">
                    Porsche wheel
                  </a>{" "}
                  — © Achim Raschka /{" "}
                  <a href="https://creativecommons.org/licenses/by-sa/4.0/">
                    CC BY-SA 4.0
                  </a>{" "}
                  (via Wikimedia Commons). Recortes para celular e desktop.
                </p>
                <p>
                  <a href="https://commons.wikimedia.org/wiki/File:Car_tires.jpg">
                    At the Tire Store
                  </a>{" "}
                  — Angie ·{" "}
                  <a href="https://creativecommons.org/licenses/by/2.0/">
                    CC BY 2.0
                  </a>
                </p>
                <p>
                  <a href="https://commons.wikimedia.org/wiki/File:Wheel_alignment_on_a_Ford_Focus_1.jpg">
                    Wheel alignment on a Ford Focus 1
                  </a>{" "}
                  — Photograph by Mike Peel (
                  <a href="https://www.mikepeel.net/">www.mikepeel.net</a>) ·{" "}
                  <a href="https://creativecommons.org/licenses/by-sa/4.0/">
                    CC BY-SA 4.0
                  </a>
                </p>
              </div>
            )}
          </section>
        )}
        {(!id || id === "pneus") && <Search onQuote={quote} />}
        {!id && (
          <>
            <section className="collection" aria-label="Pneus e rodas">
              <h2>Pneus e rodas</h2>
              <p>Explore as linhas e consulte a disponibilidade na unidade.</p>
              <div className="pair">
                {["Pneus", "Rodas"].map((v, i) => (
                  <a key={v} href={link(nav[i])}>
                    <Media name={i ? 14 : "pneus-reais"} />
                    <h2>
                      {v}
                      <span>
                        {i
                          ? "Escolha o acabamento das suas rodas."
                          : "Encontre a medida para o seu carro."}
                      </span>
                      <small>Explorar coleção ↗</small>
                    </h2>
                  </a>
                ))}
              </div>
            </section>
            <Makers />
          </>
        )}
        {id === "orcamento" && (
          <section className="finder">
            <h2>O que você procura?</h2>
            <div>
              {["Pneus", "Rodas", ...services.map((s) => s[1])].map((v) => (
                <button key={v} onClick={() => quote(v)}>
                  {v}
                  <ChevronRight />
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
                  <img
                    width={1280}
                    height={827}
                    loading="lazy"
                    src={"/" + (i + 2) + ".webp"}
                    alt={"Pneu e marca " + v}
                  />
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
            <img
              width={1280}
              height={827}
              loading="lazy"
              src={"/" + (brand + 2) + ".webp"}
              alt={"Pneu da marca " + brands[brand]}
            />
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
            <Media name={14} />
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
              <h2>{id === "galeria" ? "Explore por categoria" : "Galeria"}</h2>
              <div className="tabs">
                {["Veículos", "Rodas"].map((v, i) => (
                  <button
                    key={v}
                    aria-pressed={group === i}
                    onClick={() => {
                      if (
                        document.startViewTransition &&
                        !matchMedia("(prefers-reduced-motion:reduce)").matches
                      )
                        document.startViewTransition(() => G(i));
                      else G(i);
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <div className="mosaic" aria-label="Fotos da galeria" key={group}>
              {[0, 1, 2, 3].map((k) => {
                const i = k + group * 4;
                return (
                  <button key={i} onClick={(e) => show(i, e.currentTarget)}>
                    <Media name={pics[i]} />
                    <span>{gallery[i]}</span>
                  </button>
                );
              })}
            </div>
          </section>
        )}
        {(!id || id === "servicos" || service || id === "nossa-loja") && (
          <Workshop
            institutional={id === "nossa-loja"}
            quote={quote}
            exclude={service?.[0]}
          />
        )}
        {!id && (
          <>
            <Reviews />
            {loja.fotos.oficina && (
              <a className="unitPhoto" href="/nossa-loja/">
                <RealImage slot="oficina" />
                <span>Conheça a unidade ↗</span>
              </a>
            )}
          </>
        )}
        {id === "pneus" && loja.fotos.expositor && (
          <section className="wrap displayPhoto">
            <RealImage slot="expositor" />
            <div>
              <div className="eyebrow">Na loja</div>
              <h2>
                Pneus e rodas na Djalma Batista<em>.</em>
              </h2>
              <a className="btn" href="/como-chegar/">
                Como chegar ↗
              </a>
            </div>
          </section>
        )}
        {id === "como-chegar" && loja.fotos.fachada && (
          <section className="wrap displayPhoto street">
            <RealImage slot="fachada" />
            <div>
              <h2>
                Reconheça a entrada<em>.</em>
              </h2>
              <p>
                Procure o painel amarelo da Continental acima da entrada da
                Espantalho Pneus, na Av. Djalma Batista, 369.
              </p>
            </div>
          </section>
        )}
        {!["privacidade", "termos"].includes(id) && <Location hours={hours} />}
        {(id === "como-chegar" || id === "nossa-loja") && <LocationMap />}
        {!id && (
          <>
            <section className="finish">
              <h2>
                Seu próximo quilômetro
                <br /> começa aqui<em>.</em>
              </h2>
              <p>
                Fale com nossa equipe e encontre a melhor opção para o seu
                veículo.
              </p>
              <a
                className="btn"
                {...external}
                href={chat("Gostaria de solicitar um orçamento.")}
              >
                <MessageCircle />
                Solicitar orçamento pelo WhatsApp
              </a>
            </section>
            <button className="btn dock" onClick={() => quote()}>
              <MessageCircle />
              Solicitar orçamento
            </button>
          </>
        )}
      </main>
      <footer>
        <Logo lazy />
        <a href="/nossa-loja/">Nossa loja</a>
        <a href="/contato/">Contato</a>
        <a href="/privacidade/">Privacidade</a>
        <a href="/termos/">Termos e créditos</a>
        <a href="https://www.instagram.com/espantalhopneusdjalma/">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <rect x="1.5" y="1.5" width="21" height="21" rx="6" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="18" cy="6" r="1.35" fill="currentColor" stroke="none" />
          </svg>{" "}
          Instagram
        </a>
      </footer>
      <dialog
        aria-label={photo >= 0 ? "Galeria" : "Solicitar orçamento"}
        className={photo >= 0 ? "lightbox" : "sheet"}
        ref={dlg}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (photo >= 0 && Math.abs(dx) > 60)
            P((photo + (dx < 0 ? 1 : 7)) % 8);
        }}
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
            <Media name={pics[photo]} className="product" />
            <div className="actions">
              <button aria-label="Anterior" onClick={() => P((photo + 7) % 8)}>
                <ChevronLeft />
              </button>
              <button aria-label="Próxima" onClick={() => P((photo + 1) % 8)}>
                <ChevronRight />
              </button>
              <a
                className="btn"
                {...external}
                href={chat(
                  "Quero algo parecido com a foto de " +
                    gallery[photo] +
                    " da galeria. Quais opções vocês têm?",
                )}
              >
                Quero algo parecido
              </a>
            </div>
          </>
        ) : (
          <Quote value={preset} initial={initial} key={rev} item={query} />
        )}
      </dialog>
    </>
  );
}

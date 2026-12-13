"use client";
import { Media, RealImage } from "./media";
import { useState } from "react";
import {
  MessageCircle,
  ChevronDown,
  CircleHelp,
  MapPin,
  Navigation,
  Clock,
  Copy,
  Check,
} from "lucide-react";
import { serviceImages, brands, services, address, maps, waze } from "./data";
import { contacts, days, weekly, hasSchedule, loja } from "./store";
export const chat = (request: string) =>
  "https://wa.me/" +
  contacts[0] +
  "?text=" +
  encodeURIComponent(
    "Olá, Espantalho Djalma Batista! Vim pelo site. " + request,
  );
export const external = { target: "_blank", rel: "noopener noreferrer" };
const fields = ["Largura", "Perfil", "Aro"];
const options = [
  [...Array.from({ length: 26 }, (_, i) => 125 + 10 * i)],
  Array.from({ length: 16 }, (_, i) => 20 + 5 * i),
  Array.from({ length: 17 }, (_, i) => 10 + i),
];
export function Search({
  onQuote,
}: {
  onQuote: (subject: string, mode: number, value: string) => void;
}) {
  const [mode, M] = useState(0),
    [measure, F] = useState(["", "", ""]),
    [car, C] = useState(["", "", ""]);
  return (
    <section className="lookup" id="consulta">
      <div className="lookupHead">
        <div className="eyebrow">Espantalho Pneus</div>
        <h2>
          Encontre o pneu ideal<em>.</em>
        </h2>
      </div>
      <div className="tabs">
        {["Por medida", "Por veículo", "Não sei a medida"].map((v, i) => (
          <button key={v} aria-pressed={mode === i} onClick={() => M(i)}>
            {v}
          </button>
        ))}
      </div>
      <form
        key={mode}
        onSubmit={(e) => {
          e.preventDefault();
          onQuote(
            "Pneus",
            mode,
            mode === 0
              ? measure[0] + "/" + measure[1] + " R" + measure[2]
              : mode === 1
                ? car.map((v) => v.trim()).join(" ")
                : "",
          );
        }}
      >
        {mode === 0 ? (
          <div className="sizes">
            {fields.map((f, i) => (
              <label key={f}>
                {f}
                <span className="selectWrap">
                  <select
                    required
                    value={measure[i]}
                    onChange={(e) =>
                      F(measure.map((m, k) => (k === i ? e.target.value : m)))
                    }
                  >
                    <option value="" disabled>
                      Ex. {["205", "55", "16"][i]}
                    </option>
                    {options[i].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </label>
            ))}
          </div>
        ) : mode === 1 ? (
          <div className="sizes">
            {["Marca", "Modelo", "Ano"].map((field, i) => (
              <label key={field}>
                {field}
                <input
                  required
                  value={car[i]}
                  inputMode={i === 2 ? "numeric" : "text"}
                  pattern={i === 2 ? "[0-9]{4}" : ".*\\S.*"}
                  maxLength={i === 2 ? 4 : 40}
                  placeholder={["Hyundai", "HB20", "2021"][i]}
                  onChange={(e) =>
                    C(car.map((v, k) => (k === i ? e.target.value : v)))
                  }
                />
              </label>
            ))}
          </div>
        ) : (
          <div className="guide">
            <strong>
              205 <em>/</em> 55 <em>R</em>16
            </strong>
            <p>
              Procure esses números na lateral do pneu. Se preferir, envie uma
              foto na conversa com a equipe.
            </p>
          </div>
        )}
        <button className="btn">
          {mode === 2 ? "Pedir ajuda" : "Consultar disponibilidade"}
        </button>
      </form>
      {mode !== 2 && (
        <div className="measureHint">
          {mode === 0
            ? "Exemplo de medida na lateral do pneu — 205/55 R16."
            : "A equipe confirma a medida compatível com o seu veículo."}
          {mode === 0 && (
            <details className="hint">
              <summary aria-label="Onde encontro a medida?">
                <CircleHelp size={18} />
              </summary>
              <span>
                Na lateral do pneu, procure os números em relevo perto da marca.
                Em 205/55 R16, 205 indica a largura em milímetros, 55 é o perfil
                em porcentagem e 16 é o aro em polegadas. Se a medida não
                aparecer nos seletores, use “Não sei a medida” para enviar uma
                foto.
              </span>
            </details>
          )}
        </div>
      )}
    </section>
  );
}
export function Makers() {
  return (
    <section className="belt" aria-label="Marcas da rede">
      {[0, 1].map((copy) => (
        <div key={copy} className="makers" aria-hidden={!!copy}>
          {brands.map((name, i) => (
            <a
              key={name}
              tabIndex={copy ? -1 : 0}
              href={"/pneus/" + name.toLowerCase() + "/"}
              aria-label={"Consultar " + name}
            >
              <span>
                <img
                  width={640}
                  height={414}
                  loading="lazy"
                  alt={"Logotipo " + name}
                  src={"/marca-" + (i + 2) + ".webp"}
                />
              </span>
            </a>
          ))}
        </div>
      ))}
    </section>
  );
}
export function Workshop({
  institutional,
  quote,
  exclude,
}: {
  quote: (v: string) => void;
  exclude?: string;
  institutional?: boolean;
}) {
  const list = services.filter((s) => s[0] !== exclude);
  const [selected, select] = useState(list[0][0]);
  return (
    <section className="shop studio">
      <div>
        <div className="eyebrow">Oficina • Djalma Batista</div>
        <h2>
          {exclude ? "Outros serviços" : "Serviços para seu veículo"}
          <em>.</em>
        </h2>
        {list.map(([key, name, desc], i) => (
          <details
            className="job"
            key={key}
            open={selected === key}
            onPointerEnter={(e) => {
              if (
                e.pointerType === "mouse" &&
                matchMedia("(min-width:1021px)").matches
              )
                select(key);
            }}
          >
            <summary
              onClick={(e) => {
                e.preventDefault();
                select(
                  selected === key && matchMedia("(max-width:1020px)").matches
                    ? ""
                    : key,
                );
              }}
            >
              <small>0{i + 1}</small>
              {name}
              <ChevronDown />
            </summary>
            <div>
              <Media name={serviceImages[key]} className="mobileJob" />
              <p>{desc}</p>
              <div className="actions">
                <button className="btn" onClick={() => quote(name)}>
                  Pedir orçamento
                </button>
                <a href={"/servicos/" + key + "/"}>Ver serviço ↗</a>
              </div>
            </div>
          </details>
        ))}
        <a
          className="other"
          {...external}
          href={chat("Quais outros serviços estão disponíveis na oficina?")}
        >
          Consultar outros serviços
        </a>
      </div>
      <div className="servicePic">
        {institutional && loja.fotos.oficina ? (
          <RealImage slot="oficina" />
        ) : (
          list.map(([key]) => (
            <Media
              key={key}
              name={serviceImages[key]}
              className={(selected || list[0][0]) === key ? "chosen" : ""}
            />
          ))
        )}
      </div>
    </section>
  );
}
export function Location({ hours }: { hours: string }) {
  const [done, D] = useState(false);
  return (
    <section className="destination">
      <div>
        <div className="eyebrow">Nossa unidade • Manaus</div>
        <h2>Av. Djalma Batista, 369</h2>
        <p>Parque Dez de Novembro · Manaus, AM · 69050-010</p>
        <div className="actions">
          <a className="btn ghost" href={maps} {...external}>
            <MapPin size={18} />
            Google Maps
          </a>
          <a className="btn ghost" href={waze} {...external}>
            <Navigation size={18} />
            Waze
          </a>
        </div>
      </div>
      <div className="visit">
        {hours && <strong role="status">{hours}</strong>}
        {loja.telefone && (
          <a href={"tel:" + loja.telefone.replace(/[^+0-9]/g, "")}>
            {loja.telefone}
          </a>
        )}
        {hasSchedule ? (
          <dl>
            {weekly.map(
              (h, i) =>
                h && (
                  <div key={i}>
                    <dt>{days[i]}</dt>
                    <dd>{h}</dd>
                  </div>
                ),
            )}
          </dl>
        ) : (
          <>
            <a
              {...external}
              href={chat("Qual é o horário de atendimento da unidade hoje?")}
            >
              <Clock />
              Consultar horários
            </a>
          </>
        )}
        <a {...external} href={chat("Gostaria de falar com a equipe da loja.")}>
          <MessageCircle />
          Falar com a unidade
        </a>
        <button
          data-copy-address=""
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(address);
              D(true);
              setTimeout(() => D(false), 2500);
            } catch {
              prompt("Copie o endereço", address);
            }
          }}
        >
          {done ? <Check /> : <Copy />}
          {done ? "Endereço copiado" : "Copiar endereço"}
        </button>
      </div>
    </section>
  );
}

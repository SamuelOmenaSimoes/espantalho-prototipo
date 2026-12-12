import { loja } from "./store";
import { address } from "./data";
export function Trust() {
  const { anosLoja, garantia, formasPagamento, google } = loja;
  const items = [
    anosLoja && anosLoja + " anos de loja",
    garantia && "Garantia • " + garantia,
    formasPagamento.length > 0 && formasPagamento.join(" · "),
    google.nota &&
      google.nota +
        " / 5 no Google" +
        (google.total ? " (" + google.total + ")" : ""),
  ].filter(Boolean);
  return items.length ? (
    <aside className="trust" aria-label="Informações da loja">
      {items.map((v) => (
        <strong key={String(v)}>{v}</strong>
      ))}
    </aside>
  ) : null;
}
export function StoreInfo() {
  const reviews = loja.google.avaliacoes as { autor: string; texto: string }[];
  const people = loja.equipe as { nome: string; funcao: string }[];
  return (
    <>
      {people.length > 0 && (
        <section className="wrap">
          <h2>Equipe</h2>
          {people.map((p) => (
            <p key={p.nome}>
              {p.nome} · {p.funcao}
            </p>
          ))}
        </section>
      )}
      {reviews.length > 0 && (
        <section className="wrap">
          <h2>Avaliações do Google</h2>
          {reviews.map((r, i) => (
            <blockquote key={i}>
              {r.texto} <cite>{r.autor}</cite>
            </blockquote>
          ))}
          {loja.google.url && <a href={loja.google.url}>Ver no Google</a>}
        </section>
      )}
    </>
  );
}
export function LocationMap() {
  return (
    <iframe
      className="map"
      title="Localização da Espantalho Pneus na Av. Djalma Batista, 369"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      src={
        "https://www.google.com/maps?q=" +
        encodeURIComponent(address) +
        "&output=embed"
      }
    />
  );
}
const content: Record<string, [string, string, string, [string, string][]]> = {
  alinhamento: [
    "Medição dos ângulos das rodas e comparação com as especificações do fabricante. Os ajustes possíveis variam de acordo com a suspensão.",
    "Após impactos fortes ou reparos na direção e na suspensão, vale verificar a geometria. Siga também a orientação do manual.",
    "Volante fora de centro, tendência de desvio em pista plana ou desgaste maior de um lado do pneu merecem avaliação.",
    [
      [
        "Alinhamento e balanceamento são iguais?",
        "O alinhamento trata da geometria das rodas. O balanceamento corrige a distribuição de massa do conjunto roda e pneu.",
      ],
      [
        "Se o carro puxa, sempre é alinhamento?",
        "Não. Diferenças de pressão, pneus e componentes da suspensão também podem afetar a trajetória.",
      ],
    ],
  ],
  "troca-de-oleo": [
    "Em geral, envolve drenar o óleo usado, abastecer com o lubrificante especificado e conferir o nível. Consulte a equipe sobre o filtro e os materiais incluídos.",
    "Consulte os limites de tempo e quilometragem do manual e as instruções para uso severo. Considere o limite que chegar primeiro.",
    "Prazo de manutenção atingido ou histórico desconhecido pedem conferência. Vazamentos e queda do nível exigem avaliação da causa.",
    [
      [
        "Como escolher o óleo?",
        "Verifique a viscosidade e as normas de desempenho e homologação indicadas para o motor.",
      ],
      [
        "A cor escura indica que é hora de trocar?",
        "A cor isolada não determina o prazo. Use o plano de manutenção e o histórico do veículo.",
      ],
    ],
  ],
  balanceamento: [
    "A máquina mede o desequilíbrio do conjunto roda e pneu. O profissional posiciona contrapesos quando indicado e confere o resultado.",
    "Consulte a necessidade ao montar pneus, após reparos que exigiram desmontagem ou quando surgirem vibrações.",
    "Trepidação no volante ou na carroceria em certas velocidades pode indicar desequilíbrio. Outras causas precisam ser descartadas.",
    [
      [
        "Balancear resolve qualquer vibração?",
        "Não. Uma roda deformada, um pneu danificado ou folgas mecânicas também podem provocar vibrações.",
      ],
      [
        "Qual é a diferença para o alinhamento?",
        "O balanceamento atua na distribuição de massa. O alinhamento verifica os ângulos das rodas.",
      ],
    ],
  ],
  calibragem: [
    "Medição e ajuste da pressão de acordo com as recomendações do fabricante do veículo, considerando carga e eixo.",
    "Confira com os pneus frios, na frequência recomendada no manual e antes de viajar. Verifique também o estepe, quando houver.",
    "Alerta de pressão ou perda recorrente de ar pede verificação. A aparência do pneu sozinha não confirma a pressão.",
    [
      [
        "Onde encontro a pressão correta?",
        "Consulte o manual ou a etiqueta do veículo, geralmente na coluna da porta ou na tampa de combustível.",
      ],
      [
        "A pressão é a mesma em todas as rodas?",
        "Pode variar entre os eixos e conforme a carga. Confira a tabela específica do veículo.",
      ],
    ],
  ],
};
export function ServiceInfo({ slug }: { slug: string }) {
  const [included, when, signals, questions] = content[slug];
  return (
    <section className="wrap serviceInfo">
      <div>
        {[included, when, signals].map((v, i) => (
          <article key={v}>
            <h2>
              {["O que inclui", "Quando fazer", "Sinais de que precisa"][i]}
            </h2>
            <p>{v}</p>
          </article>
        ))}
      </div>
      <h2>Perguntas frequentes</h2>
      {questions.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}

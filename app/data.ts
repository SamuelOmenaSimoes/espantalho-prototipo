export const address =
  "Av. Djalma Batista, 369, Parque Dez de Novembro, Manaus – AM";
export const maps =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(address);
export const waze =
  "https://www.waze.com/ul?q=" + encodeURIComponent(address) + "&navigate=yes";
export const brands = [
  "Continental",
  "Bridgestone",
  "XBRI",
  "Sailun",
  "Linglong",
  "Yokohama",
];
export const services = [
  [
    "alinhamento",
    "Alinhamento",
    "A equipe verifica os ângulos das rodas e os ajustes indicados para o veículo. Consulte o valor e o tempo de atendimento na Djalma Batista.",
  ],
  [
    "troca-de-oleo",
    "Troca de óleo",
    "Informe o modelo, o ano e a motorização do seu carro. Peça uma cotação do óleo indicado e consulte a opção de troca do filtro.",
  ],
  [
    "balanceamento",
    "Balanceamento",
    "Consulte a equipe sobre a verificação do equilíbrio das rodas e dos pneus na unidade Djalma Batista.",
  ],
  [
    "calibragem",
    "Calibragem",
    "Consulte a unidade sobre a conferência da pressão indicada para o seu veículo.",
  ],
];
export const serviceImages: Record<string, string> = {
  alinhamento: "focus",
  "troca-de-oleo": "troca-de-oleo",
  balanceamento: "23",
  calibragem: "tread",
};
export const pages: Record<string, string[]> = {
  "": [
    "Pneus e rodas em Manaus",
    "Consulte pneus, rodas, alinhamento e troca de óleo na Espantalho Pneus, Av. Djalma Batista, 369, Parque Dez de Novembro, Manaus. Peça seu orçamento pelo WhatsApp.",
  ],
  pneus: [
    "Pneus em Manaus",
    "Consulte medidas, marcas e valores na unidade Djalma Batista. Envie a medida ou os dados do veículo pelo WhatsApp.",
  ],
  rodas: [
    "Rodas em Manaus",
    "Escolha referências de acabamento e informe o seu veículo para consultar modelos, aros e furação com a equipe da Djalma Batista.",
  ],
  "rodas/liga-leve": [
    "Rodas de liga leve em Manaus",
    "Informe o aro desejado, modelo e ano do carro. A equipe confirma as opções de acabamento e a compatibilidade antes do pedido.",
  ],
  servicos: [
    "Serviços automotivos em Manaus",
    "Consulte valores e horários para cuidar do seu veículo na Djalma Batista.",
  ],
  galeria: [
    "Galeria automotiva",
    "Escolha uma imagem como referência para o orçamento. A equipe confirma as opções disponíveis em Manaus.",
  ],
  "nossa-loja": [
    "Espantalho na Djalma Batista",
    "Na unidade do Parque Dez de Novembro, você pode consultar pneus e rodas e combinar serviços como alinhamento e troca de óleo com a equipe.",
  ],
  contato: [
    "Atendimento em Manaus",
    "Fale com a unidade da Av. Djalma Batista para consultar preços, horários e disponibilidade.",
  ],
  "como-chegar": [
    "Como chegar à Espantalho",
    "Abra a rota até nossa unidade no Parque Dez de Novembro, em Manaus.",
  ],
  orcamento: [
    "Solicite um orçamento",
    "Escolha o que deseja consultar e revise a mensagem antes de abrir o WhatsApp.",
  ],
  privacidade: [
    "Privacidade",
    "Os campos do orçamento são processados no navegador. Ao abrir o WhatsApp, a mensagem é incluída no link e compartilhada com a plataforma, podendo ficar no histórico. Evite dados pessoais. A hospedagem pode registrar dados técnicos de acesso, como IP. Mapas e redes sociais seguem suas próprias políticas. Para dúvidas, use o contato da unidade.",
  ],
  termos: [
    "Termos de uso",
    "Imagens ilustrativas. Marcas da rede não garantem disponibilidade na unidade. Preços, compatibilidade, estoque e horários dependem de confirmação pelo atendimento. Uma consulta não reserva produtos nem agenda serviços. As imagens da oficina são ilustrativas.",
  ],
};
brands.forEach(
  (b) =>
    (pages["pneus/" + b.toLowerCase()] = [
      "Pneus " + b + " em Manaus",
      "Consulte a linha " +
        b +
        " com a unidade Djalma Batista. Informe a medida na lateral do pneu ou o modelo do seu veículo para verificar opções e prazos.",
    ]),
);
services.forEach(
  ([key, title, desc]) =>
    (pages["servicos/" + key] = [title + " em Manaus", desc]),
);

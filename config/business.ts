/** Configuração comercial centralizada. Revise docs/PENDING_ITEMS.md antes de publicar. */
export const domain = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/$/,
  "",
);
export const demo =
  process.env.NEXT_PUBLIC_DEMO !== "false" || !domain?.startsWith("https://");
export const business = {
  name: "Drops Pet Love",
  brand: "Drops Pet Love",
  label: "Pet shop e veterinária",
  theme: "drops",
  headline: "Cuidado por inteiro.",
  subtitle:
    "Consulte cuidados veterinários, higiene e produtos para pets em Cachoeirinha.",
  cta: "Ligar para consultar",
  listing: "Serviços",
  route: "servicos",
  phone: "(51) 99471-9472",
  number: "5551994719472",
  whatsapp: false,
  address: "Rua Rui Ramos, 437, loja 1",
  district: "Bairro a confirmar",
  social: "",
  socialLabel: "Instagram",
  intro:
    "Perfil na rede credenciada Petlove e diretórios de pet shops indicam atendimento veterinário e estética animal. Consulte serviços e cobertura diretamente com a equipe.",
  photo: "Cão tranquilo em ambiente de cuidado animal ilustrativo.",
  steps: [
    [
      "Escolha a opção",
      "Confira as áreas de atendimento e o que deseja consultar.",
    ],
    [
      "Fale com a equipe",
      "Confirme valores, disponibilidade e informações da sua visita.",
    ],
    [
      "Combine sua visita",
      "O atendimento depende da confirmação do estabelecimento.",
    ],
  ],
  features: [
    ["Veterinária", "Consulte a modalidade de atendimento."],
    ["Higiene", "Verifique os cuidados disponíveis."],
    [
      "Plano Petlove",
      "Confira as condições diretamente com as partes responsáveis.",
    ],
  ],
  faqs: [
    [
      "Como consultar valores?",
      "Entre em contato com o estabelecimento para obter os valores atualizados.",
    ],
    [
      "Posso reservar pelo site?",
      "Não. O horário é combinado diretamente com o estabelecimento.",
    ],
    [
      "Onde fica?",
      "Confira as informações na página de contato e confirme antes de sair.",
    ],
  ],
  mark: "DP",
  phoneNumber: "5551994719472",
  addressConfirmed: false,
};
export const mapUrl = business.addressConfirmed
  ? "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      business.name + ", " + business.address + ", Cachoeirinha, RS, Brasil",
    )
  : null;
export const links: [string, string][] = [
  ["/", "Início"],
  ["/" + business.route, business.listing],
  ["/sobre", "Sobre"],
  ["/contato", "Contato"],
];

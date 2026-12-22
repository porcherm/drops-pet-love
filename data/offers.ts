export type Offer = {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  price: number | null;
  requiresConfirmation: boolean;
};

/** Referências comerciais para consulta, não um estoque/agenda em tempo real. */
export const offers: Offer[] = [
  {
    slug: "consulta-veterinaria",
    name: "Consulta veterinária",
    category: "Veterinária",
    description:
      "Consulte a equipe sobre atendimento veterinário, horários e condições. Esta página não realiza diagnóstico.",
    icon: "Stethoscope",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "banho",
    name: "Banho",
    category: "Estética",
    description: "Consulte banho adequado ao porte e à pelagem do seu pet.",
    icon: "Bath",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "tosa-higienica",
    name: "Tosa higiênica",
    category: "Estética",
    description: "Confirme os procedimentos de higiene disponíveis.",
    icon: "Scissors",
    price: null,
    requiresConfirmation: true,
  },
  {
    slug: "produtos",
    name: "Produtos para pets",
    category: "Loja",
    description: "Consulte a variedade de itens disponíveis para cães e gatos.",
    icon: "ShoppingBag",
    price: null,
    requiresConfirmation: true,
  },
];
export const categories = [...new Set(offers.map((offer) => offer.category))];

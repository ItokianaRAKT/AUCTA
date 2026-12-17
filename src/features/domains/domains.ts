export type Domain = {
  title: string;
  description: string;
  tags: string[];
};

export const DOMAINS: Domain[] = [
  {
    title: "Solutions web",
    description:
      "Sites, plateformes et applications web rapides, pensés pour vos utilisateurs.",
    tags: ["Sites & plateformes", "Applications web"],
  },
  {
    title: "Outils métier",
    description:
      "Applications internes et logiciels de gestion conçus sur mesure pour vos opérations.",
    tags: ["Logiciels internes", "ERP & CRM dédiés"],
  },
  {
    title: "Automatisation numérique",
    description:
      "Automatisez les tâches répétitives et connectez vos outils entre eux.",
    tags: ["Workflows", "Intégrations API"],
  },
  {
    title: "Services techniques",
    description:
      "Maintenance, hébergement et suivi technique pour des systèmes fiables.",
    tags: ["Maintenance", "Hébergement"],
  },
];

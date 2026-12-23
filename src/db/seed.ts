import { asc } from "drizzle-orm";
import { db } from "@/db";
import { adminAreas, type AdminArea } from "@/db/schema";

export interface AreaDefinition {
  slug: string;
  name: string;
  imagePath: string;
  subtitle: string;
  sortOrder: number;
}

export const INITIAL_AREAS: AreaDefinition[] = [
  {
    slug: "ativos",
    name: "Ativos",
    imagePath: "/images/areas/ativos.jpg",
    subtitle: "Gestão patrimonial, inventário e controle de ativos corporativos.",
    sortOrder: 1,
  },
  {
    slug: "campo",
    name: "Campo",
    imagePath: "/images/areas/campo.jpg",
    subtitle: "Operações agrícolas, vistorias técnicas e acompanhamento em campo.",
    sortOrder: 2,
  },
  {
    slug: "comercial",
    name: "Comercial",
    imagePath: "/images/areas/comercial.jpg",
    subtitle: "Contratos, propostas comerciais, carteira de clientes e metas.",
    sortOrder: 3,
  },
  {
    slug: "controle-de-rh",
    name: "Controle de RH",
    imagePath: "/images/areas/controle-de-rh.jpg",
    subtitle: "Gestão de colaboradores, ponto, escalas e desenvolvimento humano.",
    sortOrder: 4,
  },
  {
    slug: "fabrica",
    name: "Fábrica",
    imagePath: "/images/areas/fabrica.png",
    subtitle: "Linhas de produção, lotes industriais e controle de qualidade.",
    sortOrder: 5,
  },
  {
    slug: "faturamento",
    name: "Faturamento",
    imagePath: "/images/areas/faturamento.png",
    subtitle: "Emissão fiscal, notas eletrônicas, cobranças e conciliação.",
    sortOrder: 6,
  },
  {
    slug: "fretes",
    name: "Fretes",
    imagePath: "/images/areas/fretes.png",
    subtitle: "Cotações de transporte, conhecimentos de frete e tabelas.",
    sortOrder: 7,
  },
  {
    slug: "frota",
    name: "Frota",
    imagePath: "/images/areas/frota.png",
    subtitle: "Manutenção preventiva, abastecimento e disponibilidade da frota.",
    sortOrder: 8,
  },
  {
    slug: "logistica",
    name: "Logística",
    imagePath: "/images/areas/logistica.png",
    subtitle: "Armazenagem, expedição, estoque e cadeia de suprimentos.",
    sortOrder: 9,
  },
  {
    slug: "maquinas",
    name: "Máquinas",
    imagePath: "/images/areas/maquinas.png",
    subtitle: "Telemetria, horímetros e manutenção de equipamentos pesados.",
    sortOrder: 10,
  },
  {
    slug: "operacoes",
    name: "Operações",
    imagePath: "/images/areas/operacoes.png",
    subtitle: "Central de monitoramento operacional e indicadores em tempo real.",
    sortOrder: 11,
  },
  {
    slug: "portaria",
    name: "Portaria",
    imagePath: "/images/areas/portaria.png",
    subtitle: "Controle de acesso de veículos, visitantes, cargas e pesagem.",
    sortOrder: 12,
  },
  {
    slug: "recepcao",
    name: "Recepção",
    imagePath: "/images/areas/recepcao.jpg",
    subtitle: "Atendimento corporativo, credenciamento e triagem de visitantes.",
    sortOrder: 13,
  },
  {
    slug: "roteirizador",
    name: "Roteirizador",
    imagePath: "/images/areas/roteirizador.png",
    subtitle: "Planejamento inteligente de rotas, janelas de entrega e malha.",
    sortOrder: 14,
  },
];

export async function ensureSeededAreas(): Promise<AdminArea[]> {
  for (const area of INITIAL_AREAS) {
    await db
      .insert(adminAreas)
      .values({
        slug: area.slug,
        name: area.name,
        imagePath: area.imagePath,
        subtitle: area.subtitle,
        sortOrder: area.sortOrder,
        isActive: true,
      })
      .onConflictDoUpdate({
        target: adminAreas.slug,
        set: {
          name: area.name,
          imagePath: area.imagePath,
          subtitle: area.subtitle,
          sortOrder: area.sortOrder,
        },
      });
  }

  return db
    .select()
    .from(adminAreas)
    .orderBy(asc(adminAreas.sortOrder));
}

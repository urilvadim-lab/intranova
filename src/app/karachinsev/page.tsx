import type { Metadata, Viewport } from "next";
import KFinal from "@/components/karachinsev/KFinal";

const description =
  "Александр Карачинцев, клинический психолог и психоаналитик. Краткосрочная работа с психосоматикой и регулярные психоаналитические встречи. Москва и онлайн.";

export const metadata: Metadata = {
  title: "Александр Карачинцев — психоаналитик и клинический психолог · Москва и онлайн",
  description,
  alternates: { canonical: "/karachinsev/" },
  openGraph: {
    title: "Александр Карачинцев — психоаналитик",
    description,
    locale: "ru_RU",
    type: "profile",
    url: "https://intranova.ru/karachinsev/",
  },
};

export const viewport: Viewport = { themeColor: "#17181b" };

export default function Karachinsev() {
  return <KFinal />;
}

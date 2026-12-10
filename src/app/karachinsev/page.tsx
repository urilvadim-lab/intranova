import type { Metadata, Viewport } from "next";
import KFinal from "@/components/karachinsev/KFinal";

const profileTitle = "Александр Карачинцев — психоаналитик";
const portrait = "/karachinsev/alexander-wide.webp";
const description =
  "Александр Карачинцев, клинический психолог и психоаналитик. Краткосрочная работа с психосоматикой, сексуальными расстройствами и конкретными задачами. Психоанализ. Москва и онлайн.";

export const metadata: Metadata = {
  title: "Александр Карачинцев — психоаналитик и клинический психолог · Москва и онлайн",
  description,
  alternates: { canonical: "/karachinsev/" },
  openGraph: {
    title: profileTitle,
    description,
    locale: "ru_RU",
    type: "profile",
    url: "https://intranova.ru/karachinsev/",
    images: [{ url: portrait, alt: "Александр Карачинцев" }],
  },
  twitter: {
    card: "summary_large_image",
    title: profileTitle,
    description,
    images: [portrait],
  },
};

export const viewport: Viewport = { themeColor: "#18191c" };

export default function Karachinsev() {
  return <KFinal />;
}

import type { Metadata, Viewport } from "next";
import { METRIKA_ID, SEO_TAGS } from "@/content";
// Шрифты лежат на нашем хостинге: Google Fonts из РФ работает нестабильно.
import "@fontsource/unbounded/500.css";
import "@fontsource/onest/400.css";
import "@fontsource/onest/500.css";
import "@fontsource/onest/600.css";
import "./globals.css";

// Стандартный код Яндекс.Метрики — кладём прямо в <head>, чтобы его видели проверки рекламного кабинета.
const METRIKA_SNIPPET = `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=${METRIKA_ID}','ym');ym(${METRIKA_ID},'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:"dataLayer",referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});`;
const SITE = "https://intranova.ru";
const TITLE = "INTRANOVA — интенсив практической работы с внутренним состоянием · предзапись на январь 2027, Москва";
const DESCRIPTION =
  "Однодневный интенсив INTRANOVA: практическая работа с внутренним состоянием, психосоматикой и тревогой. Психологические, телесные и гипнотические методы, небольшая группа, 6 часов практики. Открыта предзапись на январь 2027, Москва.";
const OG_DESCRIPTION =
  "Следующий интенсив — в январе 2027. Те же ведущие и формат, новая тема. Предзапись по цене 5 000 ₽ до 18 января. Москва.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  keywords: SEO_TAGS,
  verification: { yandex: "d3884bf2d6a91680" },
  openGraph: {
    title: "INTRANOVA — следующий интенсив в январе 2027 · предзапись",
    description: OG_DESCRIPTION,
    locale: "ru_RU",
    type: "website",
    url: SITE,
    siteName: "INTRANOVA",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "INTRANOVA — интенсив практической работы с психосоматикой" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "INTRANOVA — следующий интенсив в январе 2027 · предзапись",
    description: OG_DESCRIPTION,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f1024",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <head>
        <script dangerouslySetInnerHTML={{ __html: METRIKA_SNIPPET }} />
      </head>
      <body>
        {children}
        {/* Разметку Event (eventLd) вернуть, когда будет точная дата нового интенсива: без startDate она невалидна */}
        <noscript>
          <div>
            <img src={`https://mc.yandex.ru/watch/${METRIKA_ID}`} style={{ position: "absolute", left: "-9999px" }} alt="" />
          </div>
        </noscript>
      </body>
    </html>
  );
}

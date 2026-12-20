import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { CosmicPresentation } from "../components/CosmicPresentation";

const searchSchema = z.object({ slide: z.number().default(1).catch(1) });

export const Route = createFileRoute("/")({
  ssr: false,
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "رحلة الكون | عرض علمي بصري تفاعلي" },
      { name: "description", content: "عرض عربي تفاعلي يشرح نشأة الكون وتمدده ودورة حياة النجوم وأنواع المجرات بمشاهد علمية متحركة." },
      { property: "og:title", content: "رحلة الكون | عرض علمي بصري تفاعلي" },
      { property: "og:description", content: "مشاهد كونية متحركة وتحكم كامل للمدرس، من الانفجار العظيم إلى درب التبانة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { slide } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  return <CosmicPresentation slide={slide} onSlideChange={(nextSlide) => void navigate({ to: ".", search: { slide: nextSlide } })} />;
}

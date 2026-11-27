import { ServicesPageClient, type ServiceListItem } from "./ServicesPageClient";
import { services } from "@/content/services";

// Static: built from src/content/services.ts at deploy time.
export default function ServicesPage() {
  const items: ServiceListItem[] = services.map((s) => ({
    slug: s.slug,
    image: s.cardImage,
    number: s.number,
    title: s.title,
    shortDesc: s.shortDescription,
    description: s.cardDescription,
  }));
  return <ServicesPageClient items={items} />;
}

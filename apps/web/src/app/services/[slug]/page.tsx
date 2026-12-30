import { notFound } from "next/navigation";
import { getServiceBySlugData } from "@/sanity/fetchers";

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlugData(slug);
  if (!service) notFound();

  return (
    <main className="p-10">
      <h1>{service.title}</h1>
      <h2>{service.aboutHeading}</h2>
      <p>{service.aboutText}</p>
    </main>
  );
}

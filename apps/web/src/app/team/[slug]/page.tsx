import { notFound } from "next/navigation";
import { getTeamMemberBySlugData } from "@/sanity/fetchers";

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = await getTeamMemberBySlugData(slug);
  if (!member) notFound();

  return (
    <main className="p-10">
      <h1 className="text-3xl font-semibold">{member.name}</h1>
      <p>{member.role}</p>
    </main>
  );
}

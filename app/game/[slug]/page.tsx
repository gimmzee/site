import GameDetailClient from "@/components/GameDetailClient";

export default async function GamePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ id?: string }>;
}) {
  const { slug } = await params;
  const { id } = await searchParams;

  return <GameDetailClient slug={slug} id={id ?? slug} />;
}

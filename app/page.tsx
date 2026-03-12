import SearchResults from "@/components/SearchResults";
import FeaturedDeals from "@/components/FeaturedDeals";
import HeroSearch from "@/components/HeroSearch";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {!query && <HeroSearch />}

      {query ? (
        <SearchResults query={query} />
      ) : (
        <FeaturedDeals />
      )}
    </div>
  );
}

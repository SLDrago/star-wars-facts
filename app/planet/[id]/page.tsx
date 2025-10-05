import PlanetDetailClient from "./PlanetDetailClient";

async function fetchPlanet(id: string) {
  const res = await fetch(`https://swapi.dev/api/planets/${id}/`);
  if (!res.ok) {
    throw new Error("Failed to fetch planet details");
  }
  return res.json();
}

export default async function PlanetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const planet = await fetchPlanet(id);

  return (
    <main className="bg-gray-900 text-white p-11 flex justify-center">
      <div className="w-full max-w-4xl">
        <PlanetDetailClient planet={planet} />
      </div>
    </main>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import PlanetCard from "./components/PlanetCard";
import Link from "next/link";

const SWAPI_URL = "https://swapi.dev/api/planets/";

// === Define types ===
interface Planet {
  name: string;
  diameter: string;
  terrain: string;
  population: string;
  rotation_period: string;
  url: string;
}

interface PlanetAPIResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Planet[];
}

// === Main Component ===
export default function Home() {
  const [planets, setPlanets] = useState<Planet[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<PlanetAPIResponse | null>(null);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"" | "low-high" | "high-low">("");

  // === Sorting Logic ===
  const sortPlanets = useCallback((list: Planet[], order: string) => {
    if (!order) return list;
    return [...list].sort((a, b) => {
      const da = Number(a.diameter) || 0;
      const db = Number(b.diameter) || 0;
      return order === "low-high" ? da - db : db - da;
    });
  }, []);

  // === Fetch Planets ===
  const fetchPlanets = useCallback(async (page: number, search: string) => {
    setLoading(true);
    try {
      const res = await fetch(`${SWAPI_URL}?search=${search}&page=${page}`);
      const fetchedData: PlanetAPIResponse = await res.json();
      setData(fetchedData);

      // sort using current sort order
      const sortedResults = sortPlanets(fetchedData.results || [], sortOrder);
      setPlanets(sortedResults);
    } catch (error) {
      console.error("Error fetching planets:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // === Fetch on page/search change ===
  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.length === 0 || search.length > 2) {
        fetchPlanets(page, search);
      }
    }, 700);
    return () => clearTimeout(delay);
  }, [page, search, fetchPlanets]);

  // === Resort locally when sort order changes ===
  useEffect(() => {
    if (data?.results) {
      const sorted = sortPlanets(data.results, sortOrder);
      setPlanets(sorted);
    }
  }, [sortOrder, data, sortPlanets]);

  // === UI ===
  return (
    <main className="bg-gray-900 text-white">
      {/* Title */}
      <div className="flex justify-center p-8">
        <h2 className="text-4xl font-semibold hover:font-bold transition-all duration-300">
          Planets
        </h2>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-3 p-4">
        <select
          value={sortOrder}
          onChange={(e) =>
            setSortOrder(e.target.value as "low-high" | "high-low" | "")
          }
          className="bg-gray-800 text-white border border-gray-700 rounded-2xl py-2 px-4 
          hover:bg-gray-700 transition duration-200 focus:outline-none focus:ring-2 focus:ring-amber-600 w-[300px]"
        >
          <option value="">Select Order</option>
          <option value="low-high">Diameter: Low → High</option>
          <option value="high-low">Diameter: High → Low</option>
        </select>

        <input
          type="text"
          placeholder="Search planets..."
          className="bg-gray-800 text-white border border-gray-700 rounded-2xl py-2 px-4 
          hover:bg-gray-700 transition duration-200 focus:outline-none focus:ring-2 focus:ring-amber-600 w-[300px]"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Loader */}
      {loading && (
        <div className="flex justify-center items-center p-8">
          <div className="w-12 h-12 border-4 border-gray-300 border-t-4 border-t-black rounded-full animate-spin"></div>
        </div>
      )}

      {/* Planet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
        {planets.map((planet) => {
          const planetId = planet.url.split("/").filter(Boolean).pop();
          return (
            <Link key={planet.name} href={`/planet/${planetId}`}>
              <PlanetCard
                key={planet.name}
                planetName={planet.name}
                diameter={planet.diameter}
                terrain={planet.terrain}
                population={planet.population}
                rotation_period={planet.rotation_period}
              />
            </Link>
          );
        })}
      </div>

      {/* Pagination */}
      {planets.length !== 0 && data && (
        <div className="flex justify-center gap-4 pb-8">
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={data.previous === null}
            className={`px-4 py-2 rounded transition-transform duration-200
              ${
                data.previous === null
                  ? "bg-gray-400 cursor-not-allowed scale-100"
                  : "bg-black hover:scale-105 hover:bg-gray-800 cursor-pointer text-white"
              }`}
          >
            Previous
          </button>

          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={data.next === null}
            className={`px-4 py-2 rounded transition-transform duration-200
              ${
                data.next === null
                  ? "bg-gray-400 cursor-not-allowed scale-100"
                  : "bg-black hover:scale-105 hover:bg-gray-800 cursor-pointer text-white"
              }`}
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}

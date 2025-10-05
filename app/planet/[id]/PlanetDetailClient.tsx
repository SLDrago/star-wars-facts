// app/planet/[id]/PlanetDetailClient.tsx
"use client";

import React from "react";
import Link from "next/link";

type Planet = {
  name: string;
  diameter: string;
  rotation_period: string;
  climate?: string;
  terrain?: string;
  population?: string;
  gravity?: string;
  orbital_period?: string;
  surface_water?: string;
  created?: string;
  url?: string;
};

export default function PlanetDetailClient({ planet }: { planet: Planet }) {
  // numeric conversions (handle "unknown")
  const diameterNum = Number(planet.diameter);
  const rotationPeriodNum = Number(planet.rotation_period);

  const hasValidNumbers =
    Number.isFinite(diameterNum) &&
    Number.isFinite(rotationPeriodNum) &&
    rotationPeriodNum > 0;

  // equatorial speed (km / hour) = circumference / rotationPeriod
  const rotationSpeed = hasValidNumbers
    ? (2 * Math.PI * (diameterNum / 2)) / rotationPeriodNum
    : null;

  // scale the visual circle by log(rotationSpeed) to keep sizes reasonable
  // clamp to a comfortable range [0.6, 2.2]
  const scale = rotationSpeed
    ? (() => {
        const logV = Math.log10(rotationSpeed + 1); // +1 to avoid log10(0)
        // map logV roughly from [2..4.5] -> scale range, then clamp
        const v = 0.6 + ((logV - 2) / (4.5 - 2)) * 1.6;
        return Math.min(2.2, Math.max(0.6, v));
      })()
    : 1;

  // animation duration for one rotation (seconds). smaller rotationPeriod => faster spin
  const animDuration = hasValidNumbers
    ? Math.min(12, Math.max(0.6, rotationPeriodNum / 6))
    : 4;

  const sizePx = Math.round(160 * scale); // base 160px scaled

  return (
    <div>
      <Link
        href="/"
        className="text-amber-400 hover:underline inline-block mb-4"
      >
        ← Back to list
      </Link>

      <h1 className="text-4xl font-bold text-amber-500 mb-4">{planet.name}</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Info column */}
        <div className="flex-1 bg-gray-800 p-6 rounded-2xl shadow-lg">
          <p>
            <strong>Diameter:</strong> {planet.diameter}
          </p>
          <p>
            <strong>Rotation period (hours):</strong> {planet.rotation_period}
          </p>
          <p>
            <strong>Rotation speed (equator):</strong>{" "}
            {rotationSpeed ? `${rotationSpeed.toFixed(2)} km/h` : "Unknown"}
          </p>
          <p>
            <strong>Climate:</strong> {planet.climate}
          </p>
          <p>
            <strong>Terrain:</strong> {planet.terrain}
          </p>
          <p>
            <strong>Population:</strong> {planet.population}
          </p>
          <p>
            <strong>Gravity:</strong> {planet.gravity}
          </p>
          <p>
            <strong>Orbital Period:</strong> {planet.orbital_period} days
          </p>
          <p>
            <strong>Surface Water:</strong> {planet.surface_water} %
          </p>
          {planet.created && (
            <p className="text-sm text-gray-400 mt-3">
              Created: {new Date(planet.created).toLocaleString()}
            </p>
          )}
        </div>

        {/* Visual column */}
        <div className="flex flex-col items-center justify-center gap-3">
          <div
            aria-hidden
            className="rounded-full bg-gradient-to-br from-sky-400 to-indigo-900 animate-spin shadow-lg"
            style={{
              width: `${sizePx}px`,
              height: `${sizePx}px`,
              animationDuration: `${animDuration}s`,
            }}
          />

          <div className="text-sm text-gray-400 text-center">
            {rotationSpeed
              ? `Visual scale ${scale.toFixed(
                  2
                )}× — spin ${animDuration.toFixed(2)}s per rotation`
              : "Rotation data unavailable"}
          </div>
        </div>
      </div>
    </div>
  );
}

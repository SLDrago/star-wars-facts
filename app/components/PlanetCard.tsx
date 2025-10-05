import Image from "next/image";

type PlanetCardProps = {
  planetName?: string;
  diameter?: string;
  terrain?: string;
  population?: string;
  rotation_period?: string;
};

export default function PlanetCard({
  planetName = "Unknown Planet",
  diameter = "N/A",
  terrain = "Unknown",
  population = "Undefined",
  rotation_period = "Unknown",
}: PlanetCardProps) {
  const rotation_speed =
    Number(diameter) && Number(rotation_period)
      ? (
          (2 * Math.PI * (Number(diameter) / 2)) /
          Number(rotation_period)
        ).toFixed(2)
      : "N/A";
  return (
    <div className="border-2 rounded-2xl py-4 px-10 bg-black/95 backdrop-blur-sm shadow-lg flex flex-col overflow-hidden hover:cursor-pointer transform transition-transform duration-300 hover:scale-101">
      <h4 className="text-2xl font-bold text-center py-2 text-amber-600">
        {planetName}
      </h4>
      <div className="pb-1">
        <span className="text-md font-body font-semibold text-white mr-2">
          Diameter:
        </span>
        <span className="text-md font-body text-gray-400">{diameter} km</span>
      </div>
      <div className="pb-1">
        <span className="text-md font-body font-semibold text-white mr-2">
          Terrain:
        </span>
        <span className="text-md font-body text-gray-400">{terrain}</span>
      </div>
      <div className="pb-1">
        <span className="text-md font-body font-semibold text-white mr-2">
          Population:
        </span>
        <span className="text-md font-body text-gray-400">{population}</span>
      </div>
      <div className="pb-4">
        <span className="text-md font-body font-semibold text-white mr-2">
          Rotation Speed:
        </span>
        <span className="text-md font-body text-gray-400">
          {rotation_speed === "N/A" ? rotation_speed : `${rotation_speed} km/h`}
        </span>
      </div>
      <Image
        src="/planet.svg"
        alt="planet svg"
        width={180}
        height={180}
        className="absolute bottom-[-70px] sm:bottom-[-40px] right-[-70px] sm:right-[-40px] opacity-20 pointer-events-none select-none"
      />
    </div>
  );
}

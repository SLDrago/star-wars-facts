import Image from "next/image";

export default function HeroBanner() {
  return (
    <div className="relative w-full h-[400px] z-0 overflow-hidden">
      <Image
        src="/background.jpg"
        alt="star wars background"
        fill
        priority
        className="object-cover z-0"
      />
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <h1 className="text-white text-4xl font-bold drop-shadow-lg py-6 px-3 sm:border-2 sm:rounded-lg text-center">
          Welcome to Star Wars Facts
        </h1>
      </div>
    </div>
  );
}

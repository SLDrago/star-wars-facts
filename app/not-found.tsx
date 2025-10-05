import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col justify-center items-center text-center p-11 space-y-10">
      <h2 className="text-6xl font-bold">404 Not Found</h2>
      <p className="font-body">Could not find requested resource</p>
      <Link
        href="/"
        className="bg-black py-2 px-4 transform transition-transform duration-300 hover:scale-102 text-white rounded-lg"
      >
        Return Home
      </Link>
    </div>
  );
}

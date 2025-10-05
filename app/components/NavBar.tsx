import React from "react";

type Props = {
  title?: string;
};

export default function NavBar({ title = "The Starwars API" }: Props) {
  return (
    <nav>
      <h1 className="text-center font-medium text-4xl py-5 bg-gray-900 text-white">
        {title}
      </h1>
    </nav>
  );
}

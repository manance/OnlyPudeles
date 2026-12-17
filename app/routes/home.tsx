import type { Route } from "./+types/home";
import { Link } from "react-router";
import  Waves  from "~/lib/waves";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "OnlyPudeles" },
    { name: "description", content: "Find your favorite bottles!" },
  ];
}

export default function Home() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center gap-4 overflow-hidden px-4 text-center text-blue-900">
      <h1 className="text-4xl">
        Welcome to <strong>OnlyPudeles</strong>!
      </h1>
      <h2 className="text-xl">Take a look at the best looking bottle pictures!</h2>
      <Link
        to="/pudeles"
        className="mt-4 rounded-full bg-blue-600 px-8 py-3 text-white shadow transition hover:bg-blue-700">
        Start!
      </Link>
      <Waves />
    </main>
  );
}

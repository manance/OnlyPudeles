import type { Route } from "./+types/home";
import { Link } from "react-router";

const WAVE = "M0 100 Q150 0 300 100 T600 100 T900 100 T1200 100 T1500 100 T1800 100 T2100 100 T2400 100 V200 H0 Z";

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
        className="mt-4 rounded-full bg-blue-600 px-8 py-3 text-white shadow transition hover:bg-blue-700"
      >
        Start!
      </Link>

      {/* Waves */}
      <div className="pointer-events-none absolute bottom-0 left-0 -z-0 h-48 w-full overflow-hidden">
        <svg
          viewBox="0 0 2400 200"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-full w-[200%] fill-blue-300/60"
          style={{ animation: "wave 18s linear infinite" }}
        >
          <path d={WAVE} />
        </svg>
        <svg
          viewBox="0 0 2400 200"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-3/4 w-[200%] fill-blue-400/60"
          style={{ animation: "wave 12s linear infinite reverse" }}
        >
          <path d={WAVE} />
        </svg>
        <svg
          viewBox="0 0 2400 200"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-1/2 w-[200%] fill-blue-500/60"
          style={{ animation: "wave 8s linear infinite" }}
        >
          <path d={WAVE} />
        </svg>
      </div>
    </main>
  );
}

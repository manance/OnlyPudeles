import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "OnlyPudeles" },
    { name: "description", content: "Find your favorite bottles!" },
  ];
}

export default function Home() {
  return (
    <main>
      <h1>Hello</h1>
    </main>
  )
}

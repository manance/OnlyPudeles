import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "OnlyPudeles" },
    { name: "description", content: "Find your favorite bottles!" },
  ];
}

export default function Home() {
  return <Welcome />;
}

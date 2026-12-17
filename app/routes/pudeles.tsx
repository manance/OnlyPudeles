import { api } from "~/lib/api";
import { Link } from "react-router";
import type { Route } from "./+types/pudeles";
import type { Bottle } from "~/types";

export async function loader() {
  try {
    const bottles = await api<Bottle[]>("/pudeles");
    return { bottles, error: null };
  } catch (e: any) {
    return ({
      bottles: [] as Bottle[],
      error: e.message ?? "Something went wrong! Please try again!"
    });
  }
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "OnlyPudeles - List" },
  ];
}

export default function Pudeles({ loaderData }: Route.ComponentProps) {
  const { bottles } = loaderData;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Bottles</h1>
      <ul className="grid gap-4">
        {bottles.map((bottle) => (
          <li key={bottle.id}>
            <img src={bottle.img_url} alt={bottle.name} width={120} />
            <Link to={`/pudeles/${bottle.id}`}>{bottle.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
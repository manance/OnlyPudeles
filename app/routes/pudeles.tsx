import { api } from "~/lib/api";
import { Link } from "react-router";
import type { Route } from "./+types/pudeles";
import type { Bottle } from "~/types";
import  Waves  from "~/lib/waves";


export async function loader() {
  try {
    const bottles = await api<Bottle[]>("/pudeles");
    bottles.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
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
    <main className="relative flex h-screen w-full flex-col items-center gap-4 px-4 text-center text-blue-900">
      <div className="relative z-10 mt-8 flex h-4/5 min-w-3/7 flex-col items-center overflow-hidden rounded-sm bg-blue-200 shadow-md">
        <div className="flex h-10 w-full items-center rounded-t-sm bg-blue-300 ps-7 text-start text-2xl">
          <h1 className="text-white flex">
            OnlyPudeles
          </h1>
        </div>
      
        <ul className="flex w-full snap-y snap-mandatory scroll-pt-10 flex-col items-center gap-20 overflow-y-auto scroll-smooth">
          {bottles.map((bottle) => (
            <li
              key={bottle.id}
              className="w-fit snap-start snap-always rounded-xl bg-blue-300 px-5 first:mt-10 last:mb-10"
            >
              <Link to={`/pudeles/${bottle.id}`}>
                <h1 className="my-5 text-start text-5xl">{bottle.name}</h1>
                <img src={bottle.img_url} alt={bottle.name} width={500} />
                <p className="mb-8 mt-7 text-xl">{bottle.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Waves/>
    </main>
  );
}

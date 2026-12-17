import type { Route } from "./+types/pudele";
import type { Bottle } from "../types";
import { api } from "~/lib/api";
import { Link } from "react-router";
import  Waves  from "~/lib/waves";

export async function loader({ params }: Route.LoaderArgs) {
  try {
    const bottle = await api<Bottle>(`/pudeles/${params.id}`);
    return { bottle, error: null };
  } catch (e: any) {
    return ({
      bottle: null,
      error: e.message ?? "Something went wrong! Please try again!"
    });
  }
}

export function meta({ loaderData }: Route.MetaArgs) {
  const { bottle, error } = loaderData;
  return [
    { title: bottle ? `OnlyPudeles - ${bottle.name}` : "OnlyPudeles - View"},
  ];
}

export default function Pudele({ loaderData }: Route.ComponentProps) {
  const { bottle, error } = loaderData;

  if (error || !bottle) {
    return <p className="p-4 text-red-600">{error ?? "Bottle not found."}</p>;
  }

  return (
    <div className="p-4">
      <h1>{bottle.name}</h1>
      <Link to={`/pudeles`}>Back</Link>
      <img src={bottle.img_url} alt={bottle.name} />
      <p>{bottle.description}</p>
      <Waves/>
    </div>
  );
}

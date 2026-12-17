export async function api<T>(path: string): Promise<T> {
  
  const res = await fetch(`${process.env.API_URL}${path}`);
  
  if (!res.ok) throw new Response("Failed to load", { status: res.status });
  
  return res.json();
  
}
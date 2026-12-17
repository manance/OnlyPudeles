import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("pudeles", "routes/pudeles.tsx"),
  route("pudeles/:id", "routes/pudele.tsx")
  
] satisfies RouteConfig;

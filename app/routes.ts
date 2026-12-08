import {
    type RouteConfig,
    index,
    layout,
    route,
} from "@react-router/dev/routes";

export default [
    index("routes/login.tsx"),

    route("chat", "routes/home.tsx"),
] satisfies RouteConfig;
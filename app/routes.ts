import {
    type RouteConfig,
    index,
    layout,
    route,
} from "@react-router/dev/routes";

export default [
    route("login", "routes/login.tsx"),

    layout("routes/protected.tsx", [
        index("routes/home.tsx"),
        // add other protected pages here
    ]),


    route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
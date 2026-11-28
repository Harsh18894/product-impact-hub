import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./routes";
// Self-hosted fonts, loaded once for every page: no third-party request, no late swap.
import "@fontsource-variable/host-grotesk";
import "@fontsource/gabarito/800.css";
import "./index.css";

export const createRoot = ViteReactSSG({ routes });

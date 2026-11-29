import type { APIRoute } from "astro";

import { markIco } from "../lib/icons.ts";

export const GET: APIRoute = () => new Response(markIco(), { headers: { "Content-Type": "image/x-icon" } });

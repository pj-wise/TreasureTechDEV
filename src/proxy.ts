import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Locale negotiation (cookie → Accept-Language → default), redirects and
// localized-pathname rewrites. Static files, the service worker and metadata
// routes are excluded by the matcher.
export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|_next|_vercel|sw\\.js|offline\\.html|manifest\\.webmanifest|robots\\.txt|sitemap\\.xml|.*\\..*).*)"],
};

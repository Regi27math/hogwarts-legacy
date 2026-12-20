import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

// The GitHub Pages build uses relative asset URLs (base "./") and is served from a repository
// subdirectory, so the browser router takes the folder the page was opened from as its base path.
const pagesBasepath = () => {
  if (import.meta.env.BASE_URL !== "./" || typeof window === "undefined") return undefined;
  return window.location.pathname.replace(/[^/]*\.html$/, "").replace(/\/+$/, "") || undefined;
};

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  const basepath = pagesBasepath();
  const router = createRouter({
    ...(basepath ? { basepath } : {}),
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};

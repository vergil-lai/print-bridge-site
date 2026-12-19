export function onRequest({ request, next }) {
  const url = new URL(request.url);
  // Keep existing package managers, installers and update clients on their original endpoints.
  if (
    url.hostname !== "printbridge.pages.dev" ||
    !["GET", "HEAD"].includes(request.method) ||
    /^\/(apt|rpm|releases)\/|^\/install\.ps1$/.test(url.pathname)
  ) {
    return next();
  }

  url.hostname = "printbridge.vergil.page";
  url.pathname = url.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
  return Response.redirect(url, 301);
}

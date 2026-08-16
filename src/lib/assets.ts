export function assetUrl(path: string): string {
  const cleanPath = path.replace(/^\//, "");
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

export function routeHref(path: string): string {
  return `#${path}`;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";

export function withBasePath(path: string) {
  if (!path.startsWith("/") || !basePath) {
    return path;
  }

  return `${basePath}${path}`;
}

export function webflowAsset(path: string) {
  const normalized =
    path.startsWith("/webflow/") ? path.replace(/%/g, "%25") : path;

  return withBasePath(normalized);
}

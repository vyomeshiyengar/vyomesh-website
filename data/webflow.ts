export function webflowAsset(path: string) {
  return path.startsWith("/webflow/") ? path.replace(/%/g, "%25") : path;
}

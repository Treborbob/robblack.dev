import { currentVersion } from "./version";

/**
 * Shown in the debug console. Stamped at build time via next.config.ts `env`,
 * except the version, which follows the calendar like the rest of the page.
 */
export interface BuildInfo {
  version: string;
  commit: string;
  builtAt: string;
  next: string;
  node: string;
  region: string;
}

export function buildInfo(): BuildInfo {
  return {
    version: currentVersion(),
    commit: process.env.NEXT_PUBLIC_COMMIT ?? "local",
    builtAt: process.env.NEXT_PUBLIC_BUILT_AT ?? "",
    next: process.env.NEXT_PUBLIC_NEXT_VERSION ?? "",
    node: process.env.NEXT_PUBLIC_NODE_VERSION ?? "",
    region: process.env.NEXT_PUBLIC_REGION ?? "local",
  };
}

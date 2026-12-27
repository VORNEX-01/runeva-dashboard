import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";

const require = createRequire(import.meta.url);
const packageJson = require("../../package.json");

/**
 * Manually parses .env without dotenv - only sets vars not already
 * present in process.env to avoid overriding system-level config.
 */
const loadEnvFile = () => {
  try {
    const content = readFileSync(resolve(process.cwd(), ".env"), "utf-8");
    for (const line of content.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIndex = trimmed.indexOf("=");
      if (eqIndex === -1) continue;
      const key = trimmed.slice(0, eqIndex);
      const value = trimmed.slice(eqIndex + 1);
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    // No local .env file; standalone mode remains available.
  }
};

const checkBackendHealth = async (): Promise<{
  isOnline: boolean;
  apiUrl: string | null;
  authUrl: string | null;
  hasAuth: boolean;
}> => {
  const apiUrl = process.env.API_URL;
  const authUrl = process.env.NEXT_PUBLIC_AUTH_URL;

  if (!apiUrl) {
    return {
      isOnline: false,
      apiUrl: null,
      authUrl: authUrl || null,
      hasAuth: Boolean(authUrl),
    };
  }

  const healthUrl = `${apiUrl}/health`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2000);
    const response = await fetch(healthUrl, { signal: controller.signal });
    clearTimeout(timeout);

    return {
      isOnline: response.ok,
      apiUrl,
      authUrl: authUrl || null,
      hasAuth: Boolean(authUrl),
    };
  } catch {
    return {
      isOnline: false,
      apiUrl,
      authUrl: authUrl || null,
      hasAuth: Boolean(authUrl),
    };
  }
};

const buildModeSection = (
  status: Awaited<ReturnType<typeof checkBackendHealth>>,
): string => {
  const authConfigured = status.apiUrl && status.hasAuth;

  if (status.isOnline && authConfigured) {
    return [
      "🔌 Mode: Backend online",
      "   ├─ Using data from backend",
      "   └─ Route protection: enabled",
    ].join("\n");
  }

  if (authConfigured) {
    return [
      `⚠️  Backend unreachable at ${status.apiUrl}`,
      "   ├─ Pages may fail to load live data",
      "   ├─ Route protection: enabled (login unavailable)",
      "   └─ Start the backend or remove env vars to use standalone mode",
    ].join("\n");
  }

  return [
    "🔌 Mode: Standalone",
    "   ├─ Using sample data",
    "   └─ Route protection: disabled",
  ].join("\n");
};

const printStartupBanner = async () => {
  loadEnvFile();

  const status = await checkBackendHealth();
  const nodeEnv = process.env.NODE_ENV || "development";

  // eslint-disable-next-line no-console
  console.log(
    [
      "---------------------------------------------",
      "",
      `RUNEVA v${packageJson.version}`,
      "",
      `Environment: ${nodeEnv}`,
      `Node: ${process.version}`,
      "",
      buildModeSection(status),
      "",
      "---------------------------------------------",
    ].join("\n"),
  );
};

printStartupBanner();

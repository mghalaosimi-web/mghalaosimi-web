import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./admin-worker.mjs" with { type: "cf-worker" };

const hyperdriveId = process.env.MGHAL_ADMIN_HYPERDRIVE_ID || "00000000000000000000000000000000";

export default defineConfig({
  worker: {
    name: "mghal-admin",
    entrypoint,
    compatibilityDate: "2026-12-28",
    compatibilityFlags: ["nodejs_compat"],
    env: {
      ASSETS: bindings.assets(),
      HYPERDRIVE: bindings.hyperdrive({ id: hyperdriveId }),
    },
  },
});

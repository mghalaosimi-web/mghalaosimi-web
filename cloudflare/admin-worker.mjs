import { Client } from "pg";
import apiHandler from "../mghal-backend/api-handler.mjs";
import { PgPreparedDatabase } from "../mghal-backend/node/postgres-adapter.mjs";
import { createAdminWorker } from "./admin-worker-runtime.mjs";

export default createAdminWorker({ Client, apiHandler, PgPreparedDatabase });

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const legacyPages = ["../public/certificates.html", "../public/en/certificates.html"];
const source = readFileSync(new URL("../lib/credentials-data.ts", import.meta.url), "utf8");
const route = readFileSync(new URL("../app/credentials/CredentialsPageView.tsx", import.meta.url), "utf8");
const wallet = readFileSync(new URL("../lib/credly-skills-wallet.ts", import.meta.url), "utf8");
const center = readFileSync(new URL("../app/credentials/CredentialsCenter.tsx", import.meta.url), "utf8");
const ids = [...source.matchAll(/\{id:'([^']+)'/g)].map((match) => match[1]);
const expected = { cisco: 16, edraak: 6, jsnad: 1, emc: 10 };
assert.equal(ids.length, 33, "Canonical credential source must contain 33 reconciled credential records.");
assert.equal(new Set(ids).size, 33, "Credential IDs must be unique.");
assert.equal([...wallet.matchAll(/^  \{ nameEn:/gm)].length, 84, "Credly Skills Wallet must preserve all 84 public skills.");
const publicAssets = [...source.matchAll(/(?:file|preview):["'](\/certificates\/[^"']+)["']/g)].map((match) => match[1]);
for (const asset of publicAssets) assert.ok(existsSync(new URL("../public" + asset, import.meta.url)), "Missing public certificate asset " + asset);
assert.equal(publicAssets.length, 32, "All 16 Cisco PDFs, 10 Shiraa PDFs and 6 Edraak preview images must be linked.");
assert.equal([...source.matchAll(/learningOutcomesAr:/g)].length, 9, "All nine Shiraa workshops must retain their learning outcomes.");
for (const [prefix, count] of Object.entries(expected)) {
  assert.equal(ids.filter((id) => id.startsWith(prefix + "-")).length, count, "Unexpected " + prefix + " count.");
}
assert.ok(route.includes("EducationalOccupationalCredential"), "Credentials page must publish credential structured data.");
assert.ok(center.includes('featuredId = "jsnad-01"'), "JSNAD must be the featured professional credential.");
assert.ok(source.includes("JSNAD-ALOSEIMI-20241112"), "JSNAD reference ID must be preserved.");
assert.ok(source.includes("1785613862401.png"), "JSNAD original image path must be preserved.");
assert.ok(wallet.includes("Apple IOS") && wallet.includes("GRE"), "Credly skill labels must preserve exact source spellings.");
for (const id of ["3d00128b-2e0e-4c9a-9ac5-a0372aa75433","978ff13b-cf54-4e5a-8a33-19c7343c3adc","SHR-2026-HK-0144","SHR-2026-WS06-0183","SHR-2026-WS07-0150","SHR-2026-WS08-0401","SHR-2026-WS09-0079"]) assert.ok(source.includes(id), "Missing credential " + id);
for (const id of ["926baf56-48f3-4f9d-b86d-77b2c538663c","eaec19be-fa80-429e-8055-5bbd260b0776","96acb061-5011-4c45-89e3-07f8bf43980c","31c303bf-725d-4061-b6b1-2dfb76d6ad3f","dd87ef5f-4c10-4d9d-928b-cf0a995c5ccb","6e1ad458-e752-4064-a997-27092902f884","327cec43-3807-4a02-b144-c72407bdc4f3","8d8f1cba-4a98-4cd5-b3b9-fe4233f085b1","73d091cc-193d-4b57-b8e0-e64340df62c7","2319c9be-ea2f-44ff-a256-d431cd48404e","35fadd6d-f9d6-4d4f-b151-464d30637bbb","9e4dcec8-cb9c-453e-8ce9-e11b3de7a4ed","0dd89380-e65b-452d-800e-319b2a8eb797","39f41a00-d4c3-4ac2-b6fa-0f4706a62f8c"]) assert.ok(source.includes(id), "Missing owner Credly ID " + id);
for (const path of legacyPages) assert.ok(existsSync(new URL(path, import.meta.url)), "Legacy certificate asset page must remain present.");
console.log("Credential archive audit passed: 16 Cisco, 6 Edraak, 1 OpenJS and 10 EMC records.");

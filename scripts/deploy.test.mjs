import test from "node:test";
import assert from "node:assert/strict";
import { missingEnv, patchDatabaseId, buildVarArgs, PLACEHOLDER } from "./deploy.mjs";

test("missingEnv lista só o que falta", () => {
  assert.deepEqual(missingEnv({ FIREBASE_PROJECT_ID: "p", VITE_FIREBASE_API_KEY: " " }), ["VITE_FIREBASE_API_KEY", "VITE_FIREBASE_AUTH_DOMAIN", "VITE_FIREBASE_APP_ID"]);
});
test("patchDatabaseId troca o placeholder e depois o id existente; recusa lixo", () => {
  const id = "0123456789abcdef0123456789abcdef";
  const a = patchDatabaseId(`{"database_id": "${PLACEHOLDER}"}`, id);
  assert.match(a, new RegExp(id));
  const id2 = "fedcba9876543210fedcba9876543210";
  assert.match(patchDatabaseId(a, id2), new RegExp(id2));
  assert.throws(() => patchDatabaseId(a, "x\"; rm -rf"));
});
test("buildVarArgs só inclui o que está preenchido", () => {
  assert.deepEqual(buildVarArgs({ FIREBASE_PROJECT_ID: "p", TURNSTILE_SITE_KEY: "", PLATFORM_ADMIN_EMAILS: "a@b.c" }), ["--var", "FIREBASE_PROJECT_ID:p", "--var", "PLATFORM_ADMIN_EMAILS:a@b.c"]);
});

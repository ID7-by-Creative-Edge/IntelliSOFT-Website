#!/usr/bin/env node
/**
 * Prints fresh random values for the Strapi secrets in cms/.env.
 *
 *   node scripts/make-secrets.mjs
 *
 * Copy the output over the matching lines in cms/.env. Make new ones for every environment (local, live) and
 * keep them private: they sign admin logins and API tokens.
 */
import { randomBytes } from "node:crypto";

const key = () => randomBytes(16).toString("base64");

console.log(`APP_KEYS="${[key(), key(), key(), key()].join(",")}"`);
for (const name of ["API_TOKEN_SALT", "ADMIN_JWT_SECRET", "TRANSFER_TOKEN_SALT", "JWT_SECRET", "ENCRYPTION_KEY"]) {
  console.log(`${name}=${key()}`);
}

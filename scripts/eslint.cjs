// Runs ESLint with this package's own TypeScript 5.x.
//
// typescript-eslint needs TypeScript's JavaScript API (TypeScript < 6.1).
// Inside the Ticketdesk monorepo the root installs TypeScript 7 (the native
// compiler, which exports no JS API), and npm hoists ts-api-utils to the
// root where it picks that up and crashes ESLint on load. Point every
// require("typescript") at this package's copy, then start ESLint with the
// same arguments. In a standalone checkout this changes nothing.
const Module = require("node:module");
const path = require("node:path");

const pkgDir = path.join(__dirname, "..");
const localTypescript = require.resolve("typescript", { paths: [pkgDir] });

const resolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
  if (request === "typescript") return localTypescript;
  return resolveFilename.call(this, request, ...rest);
};

const eslintDir = path.dirname(
  require.resolve("eslint/package.json", { paths: [pkgDir] }),
);
require(path.join(eslintDir, "bin", "eslint.js"));

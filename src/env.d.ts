/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

/** The site is built with Node: src/data/season.ts reads SEASON from the environment. */
declare const process: { env: Record<string, string | undefined> };

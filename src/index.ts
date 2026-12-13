#!/usr/bin/env node
import { existsSync } from "node:fs";
import { join } from "node:path";
import { loadEnvFile } from "node:process";
import { main } from "./main.js";

const envPath = join(process.cwd(), ".env");
if (existsSync(envPath)) {
	loadEnvFile(envPath);
}

main(process.argv.slice(2)).catch((err) => {
	console.error("Fatal error:", err instanceof Error ? err.message : err);
	process.exit(1);
});

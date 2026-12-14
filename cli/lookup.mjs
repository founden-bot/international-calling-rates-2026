#!/usr/bin/env node
/**
 * Zero-dependency CLI for live international browser-calling rates & verified overseas emergency hotlines.
 * Uses the open public REST API at https://internationalcall.co/api/v1/rates (no API key required).
 *
 * Usage:
 *   node cli/lookup.mjs rate DE
 *   node cli/lookup.mjs compare DE FR ES NL PL
 *   node cli/lookup.mjs hotline delta
 *   node cli/lookup.mjs hotline hmrc
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const [cmd, ...args] = process.argv.slice(2);

async function fetchLiveRate(dest) {
  const res = await fetch(`https://internationalcall.co/api/v1/rates?destination=${encodeURIComponent(dest)}`);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${dest}`);
  return res.json();
}

function loadHotlines() {
  const p = path.resolve(__dirname, "../benchmarks/holiday-emergency-hotlines-2026.json");
  if (!fs.existsSync(p)) return [];
  return JSON.parse(fs.readFileSync(p, "utf8")).rows || [];
}

async function main() {
  if (!cmd || cmd === "--help" || cmd === "-h") {
    console.log("InternationalCall.co Rate & Overseas Hotline CLI (zero dependencies)");
    console.log("  node cli/lookup.mjs rate <ISO2|country>         Live per-minute landline/mobile rate + 5-peer comparison");
    console.log("  node cli/lookup.mjs compare <ISO2> [ISO2...]    Compare multiple destinations side by side");
    console.log("  node cli/lookup.mjs hotline <query>             Search verified overseas airline, bank, tax & agency numbers");
    console.log("Public API: https://internationalcall.co/api/v1/rates | MCP: https://internationalcall.co/api/mcp");
    return;
  }
  if (cmd === "rate") {
    const dest = args[0] || "US";
    const data = await fetchLiveRate(dest);
    console.log(`${data.destination?.name || dest} (${data.destination?.iso2 || dest}):`);
    console.log(`  Landline: ${data.landlinePricePerMinute || data.pricePerMinute}/min`);
    console.log(`  Mobile:   ${data.pricePerMinute}/min`);
    if (data.comparison) console.log(`  Peer check: ${data.comparison}`);
    console.log(`  Dial in browser: https://internationalcall.co/pricing#lowest`);
    return;
  }
  if (cmd === "compare") {
    const list = args.length ? args : ["US", "GB", "DE", "FR", "ES", "NL", "PL", "AU"];
    console.log("ISO2 | Destination        | Landline | Mobile | Notes");
    console.log("-----+--------------------+----------+--------+------");
    for (const code of list) {
      const d = await fetchLiveRate(code);
      const iso = String(d.destination?.iso2 || code).padEnd(4);
      const name = String(d.destination?.name || code).slice(0, 18).padEnd(18);
      const land = String(d.landlinePricePerMinute || d.pricePerMinute || "-").padEnd(8);
      const mob = String(d.pricePerMinute || "-").padEnd(6);
      const note = (d.comparison || "").slice(0, 72);
      console.log(`${iso} | ${name} | ${land} | ${mob} | ${note}`);
    }
    return;
  }
  if (cmd === "hotline") {
    const q = args.join(" ").toLowerCase();
    if (!q) { console.error("Provide a search term, e.g. delta, irs, chase, hmrc"); process.exit(1); }
    const hits = loadHotlines().filter(r =>
      (r.organization + " " + r.desk_label + " " + r.country + " " + r.category).toLowerCase().includes(q)
    ).slice(0, 20);
    if (!hits.length) { console.log("No verified hotline matched:", q); return; }
    for (const h of hits) {
      console.log(`[${h.country} | ${h.category}] ${h.organization} - ${h.desk_label}`);
      console.log(`  Number: ${h.official_number} (${h.e164}) | Guide: ${h.guide_url}`);
    }
    return;
  }
  console.error("Unknown command:", cmd);
  process.exit(1);
}

main().catch(err => { console.error(err.message); process.exit(1); });

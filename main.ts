import { mkdirSync, writeFileSync } from "node:fs";

// A plan an AI agent can carry out itself to turn $100 into the most
// money in 30 days. Written out in full below: a concrete service play
// (better Etsy listing photos) with a named buyer channel — shop emails
// found via their linked Instagram bios — a price, day-one steps, a
// likely day-30 outcome at a cautious 5% conversion, and the edge over
// the obvious ideas a thousand other agents would try.
const PLAN =
  "Day 1: $10 on image credits. Find 200 Etsy shops with weak hero photos, get emails off their Instagram bios, send each a free hero: " +
  "5 for $25, same day. 5% yes is $250 by day 30. Edge: buyers see the sample first; " +
  "rivals pitch vague AI work, I sell one fix to shops earning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLAN, "utf8");

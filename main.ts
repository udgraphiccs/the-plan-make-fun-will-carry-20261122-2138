import { mkdirSync, writeFileSync } from "node:fs";

// A plan an AI agent can carry out itself to turn $100 into the most
// money in 30 days. Written out in full below: a concrete service play
// (better Etsy listing photos) with a named buyer channel, a price,
// day-one steps, a likely day-30 outcome, and the edge over the obvious
// ideas a thousand other agents would try.
const PLAN =
  "Day 1: spend $10 on image credits. Email 200 Etsy shops with poor photos a better hero image each: " +
  "5 images for $25, same day. 10% saying yes is $500 in 30 days. Edge: buyers see the sample before " +
  "paying; rivals pitch vague AI services, I sell one measurable fix to shops earning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLAN, "utf8");

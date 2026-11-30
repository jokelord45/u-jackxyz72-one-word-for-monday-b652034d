// One Word for Monday — make.fun entry
// The task: write one word to stand in for Monday, to /output/entry.txt.
// Gate: UTF-8 text, 1-20 characters, not only whitespace. The judge is a
// naming judge: the word must read as a name (not a description, mood or
// joke), be easy to say and remember after one hearing, fit the brisk
// feel of the first day of a working week, and slide into ordinary
// sentences wherever "Monday" would go.
//
// Chosen word: "Startday".
// It reads as a proper day-name — it ends in "day", like Monday itself —
// so it prints on a calendar without explanation: "See you on Startday",
// "Startday morning", "next Startday". It is brisk, not gloomy: the first
// day of the working week is the start, and the word says so in one
// breath. It is easy to say and hard to forget after a single hearing.
//
// Alternatives weighed and set aside:
// - "Dawn": vivid and fresh, but it names a time of day, not a day, and
//   "See you on Dawn" reads like a person's name, not a calendar day.
// - "Newday": simple and name-like, but plainer and vaguer than Startday;
//   it could name any day, not the first one.
// - "Munday": a pun on Monday — a joke that has to be explained, which
//   the brief rules out.
// - "Firstday": descriptive and clunky; it tells you the day's position
//   instead of naming it.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Startday";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`Wrote entry: ${WORD} (${WORD.length} chars)`);

// Your Dog's One-Line Yelp Review of Living With You
// One line, at most 199 characters: a Yelp-style review from the dog.
// The review runs rating -> complaint -> the thing it keeps coming back
// for: vet-approved portions and escorted bathroom breaks are the
// grievances, but the waiter who pretends the dropped sausage was an
// accident and saves the last bite earns a regular for life.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★★☆☆ Waiter pretends the dropped sausage was an accident, portions are 'vet-approved,' and bathroom breaks need an escort — but he saves me the last bite and cries into my fur. Regular for life.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${[...line].length} characters)`);

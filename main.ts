// The fridge's worst advice, in one line.
// Leftover pizza, aged long enough to qualify as vintage,
// plus a bold legal theory about expiration dates.
import { mkdirSync, writeFileSync } from "node:fs";

function fridgeAdvice(): string {
  const pizza = "the leftover pizza has been in there so long it's practically an antique now";
  const dates = "the expiration date is just a suggestion from a coward";
  return `My fridge told me ${pizza}, and that ${dates}.`;
}

const line = fridgeAdvice();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);

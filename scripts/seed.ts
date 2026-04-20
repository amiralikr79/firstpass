import { db } from "../lib/db/client";
import { exams } from "../lib/db/schema";

async function main() {
  console.log("Seeding exams...");
  await db
    .insert(exams)
    .values({
      slug: "cire",
      name: "Canadian Investment Regulatory Exam",
      description: "CIRO's new scenario-based registration exam.",
    })
    .onDuplicateKeyUpdate({ set: { slug: "cire" } });
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

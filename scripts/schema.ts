/** Writes content/invite.schema.json from the zod schema so editors can autocomplete invite files. */
import fs from "node:fs";
import { z } from "zod";
import { invite } from "../src/lib/schema";

const json = z.toJSONSchema(invite, { io: "input", unrepresentable: "any" });
fs.writeFileSync("content/invite.schema.json", JSON.stringify(json, null, 2) + "\n");
console.log("wrote content/invite.schema.json");

import { translateBatchOnce } from "../src/lib/translate-core.ts";
try {
  const r = await translateBatchOnce(["Hello world","File RTI online","Cyber fraud complaint"], "te", process.env.LOVABLE_API_KEY);
  console.log("OK", r);
} catch(e) { console.log("ERR", e.message); }

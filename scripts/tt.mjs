import { translateBatchOnce } from "../src/lib/translate-core.ts";
try {
  const r = await translateBatchOnce(["Hello world","File RTI online","Cyber fraud complaint"], "te");
  console.log("OK", r);
} catch(e) { console.log("ERR", e.message); }

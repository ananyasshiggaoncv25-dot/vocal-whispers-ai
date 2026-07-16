import { createFileRoute } from "@tanstack/react-router";
import { Wizard } from "@/components/Wizard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Awaaz Legal Companion — Anonymous Legal Help for India" },
      {
        name: "description",
        content:
          "Anonymous, free, step-by-step legal assistant for Indian citizens. Generate formal applications for cyber crime, unpaid wages, pensions, RTI and more — no lawyer needed.",
      },
      { property: "og:title", content: "Awaaz Legal Companion" },
      {
        property: "og:description",
        content:
          "Anonymous, free legal applications drafted in seconds — in English, Hindi or Tamil.",
      },
    ],
  }),
  component: Wizard,
});

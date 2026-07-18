import { createFileRoute } from "@tanstack/react-router";
import { Wizard } from "@/components/Wizard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NyayifAwaaz Legal Companion — Anonymous Legal Help for India" },
      {
        name: "description",
        content:
          "Anonymous, free, step-by-step legal assistant for Indian citizens. Generate formal applications for cyber crime, unpaid wages, pensions, RTI and more — no lawyer needed.",
      },
      { property: "og:title", content: "NyayifAwaaz Legal Companion — Anonymous Legal Help for India" },
      {
        property: "og:description",
        content:
          "Anonymous, free, step-by-step legal assistant for Indian citizens. Generate formal applications for cyber crime, unpaid wages, pensions, RTI and more — no lawyer needed.",
      },
    ],
  }),
  component: Wizard,
});

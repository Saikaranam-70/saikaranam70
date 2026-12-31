import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Sai Karanam | Software Engineer",
  description: "Backend and full-stack engineering in Java, Spring Boot, .NET and Node.js. Explore my work at Bhuma Infotech, CodeForge, GateKeeper and LeetCode City.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

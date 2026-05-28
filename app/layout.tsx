import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vinicius Andrade",
  description:
    "Desenvolvedor Full Stack | Next.js · TypeScript · Python | Background em Dados e BI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

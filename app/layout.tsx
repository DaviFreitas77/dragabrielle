import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dra. Gabrielle Abade | Odontologia com cuidado e propósito",
  description:
    "Um cuidado próximo, delicado e pensado para você se sentir bem em cada etapa. Agende sua consulta com a Dra. Gabrielle Abade.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

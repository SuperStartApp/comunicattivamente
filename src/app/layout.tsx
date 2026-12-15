import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
const poppins = Poppins({subsets:["latin"], weight:["400","500","600","700","800"], display:"swap"});
export const metadata: Metadata = {
 alternates: { canonical: "/" },
 metadataBase: new URL("https://start.comunicattivamente.it"),
 title: "comunicAttivamente | Daniele Salvatori – Consulenza operativa",
 description: "Riprogettazione dei processi aziendali, organizzazione, automazione e soluzioni digitali su misura. Un problema, un obiettivo, una soluzione concreta.",
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="it"><body className={poppins.className}>{children}</body></html>;
}
import localFont from "next/font/local";
import Shell from "./Shell";
import "./globals.css";
const headings = localFont({
  src: "../../node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--heading",
});
const body = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--body",
});
export const metadata = {
  title: {
    default: "SOLVANTA CONTRACTING L.L.C. | Dubai, UAE",
    template: "%s | SOLVANTA CONTRACTING L.L.C.",
  },
  description:
    "Contact SOLVANTA CONTRACTING L.L.C., a Dubai building contractor, about solar projects, mechanical and electrical installation and civil contracting in the UAE.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={headings.variable + " " + body.variable}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}

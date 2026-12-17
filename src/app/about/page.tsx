import { Manifesto, Overview } from "../sections";
export const metadata = {
  title: "About Us",
  description:
    "Explore SOLVANTA’s mechanical, electrical and civil contracting capabilities for UAE renewable energy, infrastructure and construction projects, our mission and values.",
};
export default function Page() {
  return (
    <div className="sub">
      <h1 className="sr">About Us</h1>
      <Manifesto full />
      <Overview />
    </div>
  );
}

import { Manifesto, Overview } from "../sections";
export const metadata = {
  title: "About Us",
  description:
    "Meet SOLVANTA, its approach to project delivery, safety and quality, and its Dubai credentials.",
};
export default function Page() {
  return (
    <div className="sub">
      <h1 className="sr">About Us</h1>
      <Manifesto />
      <Overview />
    </div>
  );
}

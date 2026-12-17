import { ServiceIndex } from "../sections";
export const metadata = {
  title: "Services",
  description:
    "Explore UAE mechanical and electrical installation, solar PV and tracker assembly, electrical infrastructure and civil contracting.",
};
export default function Page() {
  return (
    <div className="sub">
      <h1 className="sr">Services</h1>
      <ServiceIndex />
    </div>
  );
}

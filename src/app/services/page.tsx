import { ServiceIndex } from "../interactive";
export const metadata = {
  title: "Services",
  description:
    "Explore contracting, civil works, solar trackers, PV module installation and site support.",
};
export default function Page() {
  return (
    <div className="sub">
      <h1 className="sr">Services</h1>
      <ServiceIndex />
    </div>
  );
}

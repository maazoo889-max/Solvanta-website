import { Enquiry } from "../interactive";
export const metadata = {
  title: "Contact Us",
  description:
    "Contact SOLVANTA CONTRACTING L.L.C. in Port Saeed, Deira, Dubai.",
};
export default function Page() {
  return (
    <div className="sub">
      <h1 className="sr">Contact Us</h1>
      <Enquiry />
    </div>
  );
}

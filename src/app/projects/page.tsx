import { Gallery } from "../interactive";
export const metadata = {
  title: "Our Projects",
  description:
    "Browse illustrative construction, civil, industrial and solar project types.",
};
export default function Page() {
  return (
    <div className="sub">
      <h1 className="sr">Our Projects</h1>
      <Gallery />
    </div>
  );
}

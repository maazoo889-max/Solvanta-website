import { Gallery } from "../interactive";
export const metadata = {
  title: "Projects",
  description:
    "Illustrations of project scopes for solar EPCs, infrastructure contractors and developers in the UAE.",
};
export default function Page() {
  return (
    <div className="sub">
      <h1 className="sr">Projects</h1>
      <Gallery />
    </div>
  );
}

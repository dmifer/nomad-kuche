import SupperClub from "../../../views/SupperClub";
import { buildMetadata } from "../../_lib/site";

export const metadata = buildMetadata("en", "supper");

export default function Page() {
  return <SupperClub lang="en" />;
}

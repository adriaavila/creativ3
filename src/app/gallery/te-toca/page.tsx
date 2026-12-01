import { permanentRedirect } from "next/navigation";

export default function LegacyExhibit() {
  permanentRedirect("/gallery/your-move");
}

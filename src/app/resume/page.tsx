import { redirect } from "next/navigation";

export default function ResumePage() {
  // TODO: replace /resume.pdf with the actual resume asset in /public
  redirect("/resume.pdf");
}

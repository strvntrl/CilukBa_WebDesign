import { redirect } from "next/navigation";

/** Legacy entry point kept so old links keep working. */
export default function Page() {
  redirect("/");
}

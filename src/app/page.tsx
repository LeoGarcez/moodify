import { auth } from "../../auth";
import { redirect } from "next/navigation";
import { Hero } from "@/components/landing/hero";

export default async function Home() {
  const session = await auth();

  if (session?.accessToken && !session?.error) {
    redirect("/dashboard");
  }

  return <Hero />;
}

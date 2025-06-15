import React from "react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession();
  console.log("Session:", session);
  if (!session) {
    redirect("/login");
  }

  return <>{children}</>;
}

import React from "react";
import { redirect } from "next/navigation";
import { Sidebar } from "@/app/dashboard/components/sidebar";
import { auth } from "@/lib/auth";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session) {
    redirect("/")
  }
  return (
    <div>
      <Sidebar/>
      {children}
    </div>
  )
}

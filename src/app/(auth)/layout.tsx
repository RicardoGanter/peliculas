import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

const layout = async({
  children,
}: {
  children: React.ReactNode
}) =>  {
    const session = await getServerSession();
    if (session) {
        redirect("/dashboard");
      }
  return (
    <div>
        {children}
    </div>
  )
}

export default layout
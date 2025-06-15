import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

const layout = async({
  children,
}: {
  children: React.ReactNode
}) =>  {
    const session = await getServerSession();
    if (session) {
      return redirect("/dashboard");
    }
  return (
    <div className="h-screen my-auto flex flex-col items-center justify-center">
        {children}
    </div>
  )
}

export default layout
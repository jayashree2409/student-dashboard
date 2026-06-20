import { getCourses } from "@/lib/getCourses";
import Sidebar from "@/components/Sidebar";
import DashboardGrid from "@/components/DashboardGrid";

export default async function Home() {
  const courses = await getCourses();

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />

      <main className="flex-1 p-6">
        <DashboardGrid courses={courses || []} />
      </main>
    </div>
  );
}
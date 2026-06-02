import Sidebar from "@/components/UI/sidebar";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#FAFDFF]">
      {/* Sidebar is safely locked inside the dashboard space */}
      <Sidebar />
      
      <main className="flex-1 h-full overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
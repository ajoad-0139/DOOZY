import Topbar from "@/components/topbar";
import Sidebar from "../../components/sidebar";

const DashboardLayout = ({children}: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className="w-full h-screen flex overflow-hidden">
      <div className="shrink-0 h-full">
        <Sidebar />
      </div>

      <div className="flex-1 min-w-0 h-full flex flex-col">
        <div className="h-20 w-full shrink-0">
          <Topbar />
        </div>

        <main className="flex-1 min-h-0 w-full overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
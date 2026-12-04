import Topbar from "@/components/topbar";
import Sidebar from "../../components/sidebar";
import TaskModal from "@/components/modals/task_modal";

const DashboardLayout = ({children}: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className="w-full h-screen flex overflow-hidden">
      <TaskModal/>
      <div className="shrink-0 h-full">
        <Sidebar />
      </div>

      <div className="flex-1 min-w-0 h-full flex flex-col">
        <div className="h-20 w-full shrink-0">
          <Topbar />
        </div>

        <div className="flex-1 min-h-0 w-full overflow-y-auto p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
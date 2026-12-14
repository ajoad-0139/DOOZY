import Topbar from "@/components/navbars/topbar";
import TaskCreateModal from "@/components/modals/task_create_modal";
import TaskDeleteModal from "@/components/modals/task_delete_modal";
import TaskSearchModal from "@/components/modals/task_search_modal";
import SidebarShell from "@/components/navbars/sidebar_shell";
import LeaveApplyModal from "@/components/modals/leave_apply_modal";

const DashboardLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <div className="w-full h-dvh flex overflow-hidden">
    <TaskCreateModal />
    <TaskDeleteModal />
    <TaskSearchModal />
    <SidebarShell />
    <LeaveApplyModal/>
    <div className="flex-1 min-w-0 h-full flex flex-col">
      <div className="h-16 sm:h-20 w-full shrink-0">
        <Topbar />
      </div>
      <div className="flex-1 min-h-0 w-full overflow-y-auto p-3 sm:p-6">
        {children}
      </div>
    </div>
  </div>
)

export default DashboardLayout;
import Sidebar from "../components/sidebar";

const DashboardLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className="w-full min-h-screen flex">
      <div className="w-64 shrink-0 ">
        <Sidebar/>
      </div>

      <div className="flex-1 min-w-0">
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
import Button from "./button";
import { Menu, LayoutDashboard, Link, Upload, FileBarChart2, Bell, Settings } from "lucide-react";

const SideBar = () => {
  return (
    <aside className="w-full md:w-64 border-b md:border-r border-gray-700">
      {/* Header */}
      <div className="p-6 flex items-center justify-between md:justify-center">
        <span className="text-xl font-bold">Kailus</span>
        <Button variant="ghost" size="sm" className="md:hidden">
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      {/* Nav */}
      <nav className="space-y-2 px-6 pb-6">
        <Button variant="ghost" className="w-full justify-start gap-2">
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </Button>

        <Button variant="ghost" className="w-full justify-start gap-2">
          <Link className="w-4 h-4" />
          Integrations
        </Button>

        <Button variant="ghost" className="w-full justify-start gap-2">
          <Upload className="w-4 h-4" />
          Historical Data
        </Button>

        <Button variant="ghost" className="w-full justify-start gap-2">
          <FileBarChart2 className="w-4 h-4" />
          Reports
        </Button>

        <Button variant="ghost" className="w-full justify-start gap-2">
          <Bell className="w-4 h-4" />
          Alerts
        </Button>

        <Button variant="ghost" className="w-full justify-start gap-2">
          <Settings className="w-4 h-4" />
          Settings
        </Button>
      </nav>
    </aside>
  );
};

export default SideBar;

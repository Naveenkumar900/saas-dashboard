import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import DataTable from "../components/DataTable";

function Dashboard() {
  return (
    <div className="layout">
      {/* Sidebar */}
      <Sidebar />

      {/* Main section */}
      <div className="main">
        {/* Top Navbar */}
        <Navbar />

        {/* Page Content */}
        <div className="content">
          {/* Stats Grid */}
          <div className="stats-grid">
            <StatCard title="Revenue" value="$12,450" />
            <StatCard title="Users" value="1,240" />
            <StatCard title="Growth" value="+18%" />
            <StatCard title="Conversion" value="4.6%" />
          </div>

          {/* Data Table */}
          <div className="table-wrapper">
            <DataTable />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

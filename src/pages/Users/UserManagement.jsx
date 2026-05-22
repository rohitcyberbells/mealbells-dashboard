import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";

const InitialUsers = [
  { id: 1, name: "Alex Morgan", email: "alex.morgan@example.com", phone: "123-456-7890", department: "Engineering", status: "Active" },
  { id: 2, name: "Jordan Peterson", email: "j.peterson@example.com", phone: "098-765-4321", department: "Marketing", status: "Inactive" },
  { id: 3, name: "David Chen", email: "David.chen@example.com", phone: "555-123-4567", department: "Product", status: "Active" },
  { id: 4, name: "Sarah Jenkins", email: "s.jenkins@example.com", phone: "555-987-6543", department: "Sales", status: "Active" },
  { id: 5, name: "Robert Wilson", email: "r.wilson@example.com", phone: "555-555-5555", department: "Human Resources", status: "Active" },
];

function UserManagement() {
  const Navigate = useNavigate();
  const [users, setUsers] = useState(InitialUsers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || user.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <DashboardLayout>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-gray-900 text-2xl font-bold">
            User Management
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Manage and monitor platform access for all organization members
          </p>
        </div>

        <div className="flex gap-3">
          <button className="border border-gray-300 text-gray-600 text-sm px-4 py-2 rounded-lg hover:bg-gray-100 transition">
            Import Users (CSV)
          </button>

          <button
            onClick={() => Navigate("/AddUser")}
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg transition"
          >
            + Add New User
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-5">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition w-72 placeholder-gray-400"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500 text-xs">
              <th className="px-5 py-4 text-left">User</th>
              <th className="px-5 py-4 text-left">Email</th>
              <th className="px-5 py-4 text-left">Phone</th>
              <th className="px-5 py-4 text-left">Department</th>
              <th className="px-5 py-4 text-left">Status</th>
              <th className="px-5 py-4 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                {/* User */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-sm font-bold">
                      {user.name.charAt(0)}
                    </div>

                    <span className="text-gray-900 text-sm font-medium">
                      {user.name}
                    </span>
                  </div>
                </td>

                {/* Email */}
                <td className="px-5 py-4">
                  <span className="text-gray-600 text-sm">
                    {user.email}
                  </span>
                </td>

                {/* Phone */}
                <td className="px-5 py-4">
                  <span className="text-gray-600 text-sm">
                    {user.phone}
                  </span>
                </td>

                {/* Department */}
                <td className="px-5 py-4">
                  <span className="text-gray-700 text-sm">
                    {user.department}
                  </span>
                </td>

                {/* Status */}
                <td className="px-5 py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button className="text-gray-400 hover:text-orange-500 transition text-lg">
                      ⋯
                    </button>

                    <button
                      onClick={() => handleDelete(user.id)}
                      className="text-gray-400 hover:text-red-500 transition text-lg"
                    >
                      ✕
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
        <div className="px-5 py-4 flex items-center justify-between border-t border-gray-200">
          <p className="text-gray-500 text-xs">
            Showing {filteredUsers.length} of {users.length} users
          </p>

          <div className="flex gap-2">
            <button className="text-gray-500 text-xs hover:text-gray-900 px-2 py-1">
              Previous
            </button>

            <button className="bg-orange-500 text-white text-xs px-3 py-1 rounded">
              1
            </button>

            <button className="text-gray-500 text-xs hover:text-gray-900 px-2 py-1">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
          <p className="text-gray-500 text-xs mb-1">
            Total Active Users
          </p>

          <p className="text-gray-900 text-xl font-bold">
            242 <span className="text-green-500 text-xs">+12%</span>
          </p>
        </div>

        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
          <p className="text-gray-500 text-xs mb-1">
            Onboarding Pending
          </p>

          <p className="text-gray-900 text-xl font-bold">
            18 <span className="text-yellow-500 text-xs">↑</span>
          </p>
        </div>

        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm ">
          <p className="text-gray-500 text-xs mb-1">
            New Users This Month
          </p>

          <p className="text-gray-900 text-xl font-bold">
            34 <span className="text-green-500 text-xs">+15%</span>
          </p>
        </div>
      </div>

    </DashboardLayout>
  );
}

export default UserManagement;
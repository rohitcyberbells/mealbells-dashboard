import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";

const departments = [
  "Engineering",
  "Marketing",
  "Product",
  "Sales",
  "Human Resources",
];

const roles = [
  {
    id: "standard",
    name: "Standard User",
    desc: "Access to standard features",
  },
  {
    id: "manager",
    name: "Manager",
    desc: "Can manage team and view reports",
  },
  {
    id: "sys_admin",
    name: "System Admin",
    desc: "Full system access, including user management",
  },
];

function AddUser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    department: "",
    status: true,
    role: "standard",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.department
    ) {
      alert("Please fill in all required fields!");
      return;
    }

    console.log("New User:", formData);
    alert("User saved successfully!");
    navigate("/UserManagement");
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 ">
        <div>
          <h1 className="text-gray-900 text-2xl font-bold">
            Add New User
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Create a new team member and assign their initial department.
          </p>
        </div>

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-orange-500 text-sm  hover:bg-orange-600 text-white px-4 py-4 rounded-lg" 
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        {/* Form Grid */}
        <div className="grid grid-cols-2 gap-5 mb-6">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-600 text-xs font-medium uppercase tracking-wide">
              Full Name
            </label>

            <input
              type="text"
              placeholder="e.g. John Doe"
              value={formData.fullName}
              onChange={(e) =>
                handleChange("fullName", e.target.value)
              }
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition placeholder-gray-400"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-600 text-xs font-medium uppercase tracking-wide">
              Email Address
            </label>

            <input
              type="email"
              placeholder="john@company.com"
              value={formData.email}
              onChange={(e) =>
                handleChange("email", e.target.value)
              }
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition placeholder-gray-400"
            />
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-600 text-xs font-medium uppercase tracking-wide">
              Phone Number
            </label>

            <input
              type="text"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) =>
                handleChange("phone", e.target.value)
              }
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition placeholder-gray-400"
            />
          </div>

          {/* Gender */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-600 text-xs font-medium uppercase tracking-wide">
              Gender
            </label>

            <select
              value={formData.gender}
              onChange={(e) =>
                handleChange("gender", e.target.value)
              }
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition"
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
            
            </select>
          </div>

          {/* Department */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-600 text-xs font-medium uppercase tracking-wide">
              Department
            </label>

            <select
              value={formData.department}
              onChange={(e) =>
                handleChange("department", e.target.value)
              }
              className="bg-white border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-2.5 outline-none focus:border-orange-500 transition"
            >
              <option value="">Select Department</option>

              {departments.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-600 text-xs font-medium uppercase tracking-wide">
              Account Status
            </label>

            <div className="flex items-center gap-3 mt-1">
              <span className="text-gray-500 text-sm">
                User Status:
              </span>

              <button
                onClick={() =>
                  handleChange("status", !formData.status)
                }
                className={`w-11 h-6 rounded-full transition-colors relative ${
                  formData.status
                    ? "bg-orange-500"
                    : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                    formData.status ? "left-6" : "left-1"
                  }`}
                />
              </button>

              <span
                className={`text-sm ${
                  formData.status
                    ? "text-green-600"
                    : "text-gray-400"
                }`}
              >
                {formData.status ? "Active" : "Inactive"}
              </span>
            </div>
          </div>
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <label className="text-gray-600 text-xs font-medium uppercase tracking-wide mb-3 block">
            Initial Role Assignment
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() =>
                  handleChange("role", role.id)
                }
                className={`p-4 rounded-xl border text-left transition ${
                  formData.role === role.id
                    ? "border-orange-500 bg-orange-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <p
                  className={`text-sm font-medium mb-1 ${
                    formData.role === role.id
                      ? "text-orange-600"
                      : "text-gray-900"
                  }`}
                >
                  {role.name}
                </p>

                <p className="text-gray-500 text-xs">
                  {role.desc}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={() => navigate("/UserManagement")}
            className="px-5 py-2.5 rounded-lg text-sm text-gray-600 hover:text-gray-900 border border-gray-300 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-orange-500 hover:bg-orange-600 text-white transition"
          >
            Save User
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AddUser;  

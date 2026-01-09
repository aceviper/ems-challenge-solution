import { useState } from "react";
import { Link, useLoaderData } from "react-router";
import { getDB } from "~/db/getDB";

export async function loader({ request }: { request: Request }) {
  const db = await getDB();

  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page") || 1);
  const PAGE_SIZE = 10;
  const offset = (page - 1) * PAGE_SIZE;

  const employees = await db.all(
    `
    SELECT *
    FROM employees
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?
    `,
    [PAGE_SIZE, offset]
  );

  const totalRow = await db.get(`SELECT COUNT(*) as count FROM employees`);

  return {
    employees,
    page,
    totalPages: Math.ceil(totalRow.count / PAGE_SIZE),
  };
}

export default function EmployeesListPage() {
  const { employees, page, totalPages } = useLoaderData() as {
    employees: any[];
    page: number;
    totalPages: number;
  };

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");

  let filtered = employees.filter(
    (emp) =>
      emp.full_name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase()) ||
      emp.department.toLowerCase().includes(search.toLowerCase())
  );

  filtered = filtered.filter((emp) =>
    departmentFilter ? emp.department === departmentFilter : true
  );

  return (
    <div>
      <h1>Employees</h1>

      <input
        type="text"
        placeholder="Search by name, email, or department..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 12 }}
      />

      <div style={{ marginBottom: 12 }}>
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
        >
          <option value="">All Departments</option>
          {[...new Set(employees.map((e) => e.department))].map((dep) => (
            <option key={dep} value={dep}>
              {dep}
            </option>
          ))}
        </select>
      </div>

      <table border={1} cellPadding={8} cellSpacing={0} width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Job Title</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan={9} align="center">
                No employees found
              </td>
            </tr>
          ) : (
            filtered.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>
                  <Link to={`/employees/${emp.id}`}>{emp.full_name}</Link>
                </td>
                <td>{emp.email}</td>
                <td>{emp.phone || "—"}</td>
                <td>{emp.job_title}</td>
                <td>{emp.department}</td>
                <td>${emp.salary}</td>
                <td>{emp.status}</td>
                <td>
                  <Link to={`/employees/${emp.id}/edit`}>
                    <button>Edit</button>
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      
      <div style={{ marginTop: 12 }}>
        <button disabled={page <= 1}>
          <Link to={`?page=${page - 1}`}>Previous</Link>
        </button>

        <span style={{ margin: "0 8px" }}>
          Page {page} of {totalPages}
        </span>

        <button disabled={page >= totalPages}>
          <Link to={`?page=${page + 1}`}>Next</Link>
        </button>
      </div>

      <ul>
        <li>
          <Link to="/employees/new">New Employee</Link>
        </li>
        <li>
          <Link to="/timesheets">Timesheets</Link>
        </li>
      </ul>
    </div>
  );
}

import { Link, useLoaderData } from "react-router";
import { getDB } from "~/db/getDB";

export async function loader() {
  const db = await getDB();
  const employees = await db.all("SELECT * FROM employees;");

  return { employees };
}

export default function EmployeesPage() {
  const { employees } = useLoaderData() as { employees: any[] };

  return (
    <div>
      <h1>Employees</h1>

      <table border={1} cellPadding={8} cellSpacing={0} width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Job Title</th>
            <th>Department</th>
            <th>Salary</th>
          </tr>
        </thead>

        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan={8} align="center">
                No employees found
              </td>
            </tr>
          ) : (
            employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>
                  <Link to={`/employees/${employee.id}`}>
                    {" "}
                    {employee.full_name}
                  </Link>
                </td>
                <td>{employee.email}</td>
                <td>{employee.phone || "—"}</td>
                <td>{employee.job_title}</td>
                <td>{employee.department}</td>
                <td>${employee.salary}</td>
                <td>
                  <Link to={`/employee/${employee.id}/edit`}>
                    <button>edit</button>
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <hr />

      <ul>
        <li>
          <a href="/employees/new">➕ New Employee</a>
        </li>
        <li>
          <a href="/timesheets/">🕒 Timesheets</a>
        </li>
      </ul>
    </div>
  );
}

import { useState } from "react";
import { Link, useLoaderData } from "react-router";
import { getDB } from "~/db/getDB";

export async function loader() {
  const db = await getDB();
  const timesheetsAndEmployees = await db.all(
    "SELECT timesheets.*, employees.full_name, employees.id AS employee_id FROM timesheets JOIN employees ON timesheets.employee_id = employees.id"
  );

  return { timesheetsAndEmployees };
}

export default function TimesheetsPage() {
  const { timesheetsAndEmployees } = useLoaderData();

  const [search, setSearch] = useState("");
  const [employeeFilter, setEmployeeFilter] = useState("");

  let filtered = timesheetsAndEmployees.filter(
    (emp: { full_name: string; email: string; department: string }) =>
      emp.full_name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase()) ||
      emp.department.toLowerCase().includes(search.toLowerCase())
  );

  filtered = filtered.filter((emp: { full_name: any }) =>
    employeeFilter ? emp.full_name === employeeFilter : true
  );

  return (
    <div>
      <h1>Timesheets</h1>

      <input
        type="text"
        placeholder="Search by name, email, or department..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 12 }}
      />

      <div style={{ marginBottom: 12 }}>
        <select
          value={employeeFilter}
          onChange={(e) => setEmployeeFilter(e.target.value)}
        >
          <option value="">All Employees</option>

          {[...new Set(timesheetsAndEmployees.map((e) => e.full_name))].map(
            (fullName) => (
              <option key={fullName} value={fullName}>
                {fullName}
              </option>
            )
          )}
        </select>
      </div>

      <div>
        <button>Table View</button>
        <button>Calendar View</button>
      </div>
      {true ? (
        <div>
          <table border={1} cellPadding={8} cellSpacing={0} width="100%">
            <thead>
              <tr>
                <th>ID</th>
                <th>start_time</th>
                <th>end_time</th>
                <th>summary</th>
                <th>employee</th>
              </tr>
            </thead>
            <tbody>
              {timesheetsAndEmployees.map((t: any) => (
                <tr key={t.id}>
                  <td>
                    <Link to={`/timesheets/${t.id}`}>{t.id}</Link>
                  </td>
                  <td>{new Date(t.start_time).toLocaleString()}</td>
                  <td>{new Date(t.end_time).toLocaleString()}</td>
                  <td>{t.summary}</td>
                  <td>{t.full_name}</td>

                  <td>
                    <Link to={`/timesheets/${t.id}/edit`}>
                      <button>edit</button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div>
          <p>
            To implement, see{" "}
            <a href="https://schedule-x.dev/docs/frameworks/react">
              Schedule X React documentation
            </a>
            .
          </p>
        </div>
      )}
      <hr />
      <ul>
        <li>
          <a href="/timesheets/new">New Timesheet</a>
        </li>
        <li>
          <a href="/employees">Employees</a>
        </li>
      </ul>
    </div>
  );
}

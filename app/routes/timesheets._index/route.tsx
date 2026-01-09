import { useState } from "react";
import { Link, useLoaderData } from "react-router";
import { getDB } from "~/db/getDB";
import CalendarApp from "component/calendarView";

export async function loader({ request }: { request: Request }) {
  const db = await getDB();

  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page") || 1);
  const offset = (page - 1) * 10;

  const timesheets = await db.all(
    `
    SELECT 
      timesheets.*,
      employees.full_name
    FROM timesheets
    JOIN employees ON timesheets.employee_id = employees.id
    ORDER BY timesheets.start_time DESC
    LIMIT ? OFFSET ?
    `,
    [10, offset]
  );

  const totalRow = await db.get(
    `SELECT COUNT(*) as count FROM timesheets`
  );

  return {
    timesheets,
    page,
    totalPages: Math.ceil(totalRow.count / 10),
  };
}


export default function TimesheetsPage() {
 const { timesheets, page, totalPages } = useLoaderData<{
  timesheets: any[];
  page: number;
  totalPages: number;
}>();


  const [search, setSearch] = useState("");
  const [view, setView] = useState<"table" | "calendar">("table");

  const filtered = timesheets.filter((t) =>
    t.full_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Timesheets</h1>

      <input
        type="text"
        placeholder="Search by employee name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 12 }}
      />

      <div style={{ marginBottom: 12 }}>
        <button onClick={() => setView("table")}>Table View</button>
        <button onClick={() => setView("calendar")}>Calendar View</button>
      </div>

      {view === "table" ? (
        <div>
          <table border={1} cellPadding={8} cellSpacing={0} width="100%">
            <thead>
              <tr>
                <th>ID</th>
                <th>Start Time</th>
                <th>End Time</th>
                <th>Summary</th>
                <th>Employee</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td>
                    <Link to={`/timesheets/${t.id}`}>{t.id}</Link>
                  </td>
                  <td>{new Date(t.start_time).toLocaleString()}</td>
                  <td>{new Date(t.end_time).toLocaleString()}</td>
                  <td>{t.summary || "-"}</td>
                  <td>{t.full_name}</td>
                  <td>
                    <Link to={`/timesheets/${t.id}/edit`}>
                      <button>Edit</button>
                    </Link>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center" }}>
                    No timesheets found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <CalendarApp timesheets={filtered} />
      )}

      <hr />

      <ul>
        <li>
          <Link to="/timesheets/new">New Timesheet</Link>
        </li>
        <li>
          <Link to="/employees">Employees</Link>
        </li>
      </ul>
    </div>
  );
}

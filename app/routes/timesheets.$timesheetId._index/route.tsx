import { Link, useLoaderData } from "react-router";
import { getDB } from "~/db/getDB";

export async function loader({ params }: { params: { timesheetId: string } }) {
  const db = await getDB();
  const timesheet = await db.get(
    "SELECT * FROM timesheets WHERE id = ?",
    params.timesheetId
  );

  const employee = await db.get(
    "SELECT * FROM employees WHERE id = ?",
    timesheet.employee_id
  );

  return { timesheet, employee };
}

export default function TimesheetPage() {
  const { timesheet, employee } = useLoaderData();

  if (!timesheet) {
    return (
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <h1>timesheets Not Found</h1>
        <Link to="/employees">← Back to timesheets</Link>
      </div>
    );
  }

  return (
    <div>
      <div>
        <h1>Timesheet View</h1>
      </div>

      <ul>
        <li>
          <strong>ID:</strong> {timesheet.id}
        </li>
        <li>
          <strong>End Time:</strong> {timesheet.end_time}
        </li>
        <li>
          <strong>Start Time:</strong> {timesheet.start_time}
        </li>
        <li>
          <strong>Summary:</strong> {timesheet.summary}
        </li>
        <li>
          <strong>Employee:</strong> {employee.full_name}
        </li>
      </ul>
      <div>
        <ul>
          <li>
            <a href="/timesheets">Timesheets</a>
          </li>
          <li>
            <a href="/timesheets/new">New Timesheet</a>
          </li>
          <li>
            <a href="/employees/">Employees</a>
          </li>
        </ul>
      </div>
    </div>
  );
}

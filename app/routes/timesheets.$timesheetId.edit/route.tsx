import { getDB } from "~/db/getDB";
import { useLoaderData, Form, Link } from "react-router";

export async function loader({ params }: { params: { timesheetId: string } }) {
  const db = await getDB();

  const timesheet = await db.get(
    "SELECT * FROM timesheets WHERE id = ?",
    params.timesheetId
  );

  const employees = await db.all("SELECT * FROM employees");

  return {
    timesheet,
    employees,
  };
}


export async function action({ request, params }: any) {
  const db = await getDB();
  const formData = await request.formData();

  const {
    start_time,
    end_time,
    employee_id,
  } = Object.fromEntries(formData);

  if (!employee_id) {
    throw new Response("Employee is required", { status: 400 });
  }

  await db.run(
    `UPDATE timesheets
     SET start_time = ?, end_time = ?, employee_id = ?
     WHERE id = ?`,
    [start_time, end_time, employee_id, params.timesheetId]
  );

  return null;
}

export default function TimesheetEditPage() {
  const { timesheet, employees } = useLoaderData<{
    timesheet: any;
    employees: any[];
  }>();

  return (
    <div>
      <h1>Edit Timesheet</h1>

      <Form method="post">
        <div>
          <label htmlFor="employee_id">Employee</label>
          <select
            name="employee_id"
            id="employee_id"
            defaultValue={timesheet.employee_id}
            required
          >
            <option value="">Select employee</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.full_name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="start_time">Start Time</label>
          <input
            type="datetime-local"
            name="start_time"
            id="start_time"
            defaultValue={timesheet.start_time}
            required
          />
        </div>
        <div>
          <label htmlFor="end_time">End Time</label>
          <input
            type="datetime-local"
            name="end_time"
            id="end_time"
            defaultValue={timesheet.end_time}
            required
          />
        </div>

         <div>
          <label htmlFor="summary">Summary</label>
          <input
            type="text"
            name="summary"
            id="summary"
            defaultValue={timesheet.summary}
            required
          />
        </div>

        <button type="submit">Update Timesheet</button>
      </Form>
      <hr /> <ul> <li> <a href="/timesheets">Timesheets</a> </li> <li> <a href="/employees">Employees</a> </li> </ul>
    </div>
  );
}

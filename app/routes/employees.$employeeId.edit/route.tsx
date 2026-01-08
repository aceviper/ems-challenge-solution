import { getDB } from "~/db/getDB";
import { useLoaderData, Form, Link } from "react-router";

export async function loader({ params }: { params: { employeeId: string } }) {
  const db = await getDB();
  const employee = await db.get(
    "SELECT * FROM employees WHERE id = ?",
    params.employeeId
  );
  return { employee: employee || null };
}

export async function action({ request, params }: any) {
  const db = await getDB();
  const formData = await request.formData();
  const {
    full_name,
    email,
    phone,
    job_title,
    department,
    salary,
    status,
  } = Object.fromEntries(formData);

  await db.run(
    `UPDATE employees
     SET full_name = ?, email = ?, phone = ?, job_title = ?, department = ?, salary = ?, status = ?
     WHERE id = ?`,
    [full_name, email, phone, job_title, department, salary, status, params.employeeId]
  );

  return null;
}

export default function EmployeeEditPage() {
  const { employee } = useLoaderData() as { employee: any };

  if (!employee) return <div>Employee not found. <Link to="/employees">Back</Link></div>;

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h1>Edit Employee</h1>

      <Form method="post">
        <div>
          <label>Full Name</label>
          <input name="full_name" defaultValue={employee.full_name} required />
        </div>

        <div>
          <label>Email</label>
          <input name="email" type="email" defaultValue={employee.email} required />
        </div>

        <div>
          <label>Phone</label>
          <input name="phone" defaultValue={employee.phone} />
        </div>

        <div>
          <label>Job Title</label>
          <input name="job_title" defaultValue={employee.job_title} />
        </div>

        <div>
          <label>Department</label>
          <input name="department" defaultValue={employee.department} />
        </div>

        <div>
          <label>Salary</label>
          <input name="salary" type="number" defaultValue={employee.salary} />
        </div>

        <div>
          <label>Status</label>
          <select name="status" defaultValue={employee.status}>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <button type="submit">Update Employee</button>
      </Form>

      <Link to={`/employees/${employee.id}`}>← Back to Profile</Link>
    </div>
  );
}

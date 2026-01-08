import { Link, useLoaderData } from "react-router";
import { getDB } from "~/db/getDB";

// Loader function to fetch a single employee
export async function loader({ params }: { params: { employeeId: string } }) {
  const db = await getDB();
  console.log("::::::::::::::", params.employeeId)
  const employee = await db.get("SELECT * FROM employees WHERE id = ?", params.employeeId);

  return { employee: employee || null };
}

export default function EmployeePage() {
  const data = useLoaderData() as { employee: any | null };
  const employee = data.employee;

  if (!employee) {
    return (
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <h1>Employee Not Found</h1>
        <Link to="/employees">← Back to Employees</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h1>Employee Profile</h1>

      {employee.photo && (
        <div>
          <img
            src={employee.photo}
            alt={employee.full_name}
            width={150}
            style={{ borderRadius: 8, marginBottom: 16 }}
          />
        </div>
      )}

      <ul>
        <li><strong>ID:</strong> {employee.id}</li>
        <li><strong>Full Name:</strong> {employee.full_name}</li>
        <li><strong>Email:</strong> {employee.email}</li>
        <li><strong>Phone:</strong> {employee.phone || "—"}</li>
        <li><strong>Date of Birth:</strong> {employee.date_of_birth || "—"}</li>
        <li><strong>Address:</strong> {employee.address || "—"}</li>
        <li><strong>Job Title:</strong> {employee.job_title}</li>
        <li><strong>Department:</strong> {employee.department}</li>
        <li><strong>Salary:</strong> ${employee.salary}</li>
        <li><strong>Employment Type:</strong> {employee.employment_type}</li>
        <li><strong>Start Date:</strong> {employee.start_date}</li>
        <li><strong>End Date:</strong> {employee.end_date || "—"}</li>
        <li><strong>Status:</strong> {employee.status}</li>
        {employee.document && (
          <li>
            <strong>Document:</strong>{" "}
            <a href={employee.document} target="_blank" rel="noopener noreferrer">
              View Document
            </a>
          </li>
        )}
      </ul>

      <div style={{ marginTop: 16 }}>
        <Link to="/employees">← Back to Employees</Link>{" | "}
        <Link to={`/employees/${employee.id}/edit`}>Edit</Link>
      </div>
    </div>
  );
}

import { Form, redirect, type ActionFunction } from "react-router";
import { getDB } from "~/db/getDB";

export const action: ActionFunction = async ({ request }) => {
  const formData = await request.formData();
  const full_name = formData.get("full_name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const job_title = formData.get("job_title") as string | null;
  const department = formData.get("department") as string | null;
  const salary = formData.get("salary") as number | null;

  const db = await getDB();

  await db.run(
    `
  INSERT INTO employees (
    full_name,
    email,
    phone,
    job_title,
    department,
    salary
  ) VALUES (?, ?, ?, ?, ?, ?)
  `,
    [full_name, email, phone, job_title, department, salary]
  );

  return redirect("/employees");
};

export default function NewEmployeePage() {
  return (
    <div>
      <h1>Create New Employee</h1>
      <Form method="post" encType="multipart/form-data">
        <div>
          <label htmlFor="full_name">Full Name</label>
          <input type="text" name="full_name" id="full_name" required />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input type="email" name="email" id="email" required />
        </div>

        <div>
          <label htmlFor="phone">Phone</label>
          <input type="text" name="phone" id="phone" required />
        </div>

        <div>
          <label htmlFor="job_title">Job Title</label>
          <input type="text" name="job_title" id="job_title" required />
        </div>

        <div>
          <label htmlFor="date_of_birth">Date Of Birth</label>
          <input
            type="datetime-local"
            name="date_of_birth"
            id="date_of_birth"
            required
          />
        </div>

        <div>
          <label htmlFor="department">Department</label>
          <input type="text" name="department" id="department" required />
        </div>

        <div>
          <label htmlFor="salary">Salary</label>
          <input type="number" name="salary" id="salary" />
        </div>

        <div>
          <label htmlFor="photo">Photo</label>
          <input type="file" name="photo" id="photo" accept="image/*" />
        </div>

        <div>
          <label htmlFor="document">Document</label>
          <input type="file" name="document" id="document" accept="files/*" />
        </div>

        <button type="submit">Create Employee</button>
      </Form>
      <hr />
      <ul>
        <li>
          <a href="/employees">Employees</a>
        </li>
        <li>
          <a href="/timesheets">Timesheets</a>
        </li>
      </ul>
    </div>
  );
}

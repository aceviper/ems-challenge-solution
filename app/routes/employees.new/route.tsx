import { Form, redirect, type ActionFunction } from "react-router";
import { getDB } from "~/db/getDB";
import { calculateAge, validateCompliance } from "utils/compliance";

export const action: ActionFunction = async ({ request }) => {
  const formData = await request.formData();

  const full_name = formData.get("full_name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const job_title = formData.get("job_title") as string;
  const department = formData.get("department") as string;
  const date_of_birth = formData.get("date_of_birth") as string;

  const salaryValue = formData.get("salary");
  const salary = Number(salaryValue);

  const photoFile = formData.get("photo") as File | null;
  const documentFile = formData.get("document") as File | null;

  const photo = photoFile?.name ?? null;
  const document = documentFile?.name ?? null;

  const age = calculateAge(date_of_birth);
  
  validateCompliance({age, salary, document})

  const db = await getDB();

  await db.run(
    `
    INSERT INTO employees (
      full_name,
      email,
      phone,
      photo,
      document,
      date_of_birth,
      job_title,
      department,
      salary
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      full_name,
      email,
      phone,
      photo,
      document,
      date_of_birth,
      job_title,
      department,
      salary,
    ]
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
          <label htmlFor="department">Department</label>
          <input type="text" name="department" id="department" required />
        </div>

        <div>
          <label htmlFor="date_of_birth">Date of Birth</label>
          <input type="date" name="date_of_birth" id="date_of_birth" required />
        </div>

        <div>
          <label htmlFor="salary">Salary</label>
          <input type="number" name="salary" id="salary" required />
        </div>

        <div>
          <label htmlFor="photo">Photo</label>
          <input type="file" name="photo" id="photo" accept="image/*" />
        </div>

        <div>
          <label htmlFor="document">Document</label>
          <input
            type="file"
            name="document"
            id="document"
            accept=".pdf,.doc,.docx,image/*"
          />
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

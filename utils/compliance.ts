export function calculateAge(dateOfBirth: string): number {
  const dob = new Date(dateOfBirth);
  const today = new Date();

  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();

  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }

  return age;
}

export function validateCompliance({
  age,
  salary,
  document,
}: {
  age: number;
  salary: number | null;
  document: string | null;
}) {
  if (age < 18) throw new Error("Employee must be at least 18 years old");
  if (!salary || salary < 50000)
    throw new Error("Salary is below minimum wage");
  if (!document) throw new Error("Employee ID document is required");
}


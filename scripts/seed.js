import sqlite3 from 'sqlite3';
import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbConfigPath = path.join(__dirname, '../database.yaml');
const dbConfig = yaml.load(fs.readFileSync(dbConfigPath, 'utf8'));

const {
  'sqlite_path': sqlitePath,
} = dbConfig;

const db = new sqlite3.Database(sqlitePath);

const employees = [
  {
    id: 1,
    full_name: "John Doe",
    email: "john.doe@gmail.com",
    phone: "+23768745678",
    date_of_birth: "1990-05-14 17:00:00",
    job_title: "Software Engineer",
    department: "Engineering",
    salary: 85000,
    Photo: "",
    document: "",
    start_date: "2021-03-01",
    end_date: "1990-05-14 17:00:00",
  },
  {
    id: 2,
    full_name: "Jane Smith",
    email: "jane.smith@gmail.com",
    phone: "+5678988009",
    date_of_birth: "1988-11-02",
    job_title: "HR Manager",
    department: "Human Resources",
    salary: 90000,
    Photo: "",
    document: "",
    start_date: "2019-07-15",
    end_date: "1990-05-14 17:00:00",
  },
  {
    id: 3,
    full_name: "Alice Johnson",
    email: "alice.johnson@gmail.com",
    phone: "+367684794894",
    date_of_birth: "1995-01-20",
    job_title: "Marketing Specialist",
    department: "Marketing",
    salary: 65000,
    Photo: "",
    document: "",
    start_date: "2023-01-10",
    end_date: "2024-12-31",
  },
];


const timesheets = [
  {
    employee_id: 1,
    start_time: '2025-02-10 08:00:00',
    summary: "maitenance of air conditioner",
    end_time: '2025-02-10 17:00:00',
  },
  {
    employee_id: 2,
    start_time: '2025-02-11 12:00:00',
    summary: "maitenance of air conditioner",
    end_time: '2025-02-11 17:00:00',
  },
  {
    employee_id: 3,
    start_time: '2025-02-12 07:00:00',
    summary: "maitenance of air conditioner",
    end_time: '2025-02-12 16:00:00',
  },
];


const insertData = (table, data) => {
  const columns = Object.keys(data[0]).join(', ');
  const placeholders = Object.keys(data[0]).map(() => '?').join(', ');

  const insertStmt = db.prepare(`INSERT INTO ${table} (${columns}) VALUES (${placeholders})`);

  data.forEach(row => {
    insertStmt.run(Object.values(row));
  });

  insertStmt.finalize();
};

db.serialize(() => {
  insertData('employees', employees);
  insertData('timesheets', timesheets);
});

db.close(err => {
  if (err) {
    console.error(err.message);
  } else {
    console.log('Database seeded successfully.');
  }
});


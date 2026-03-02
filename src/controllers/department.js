import Department from "../models/department.js";
import { generateId } from "./helpers.js";

export function getDepartments(req, res) {
  const departments = Department.values();

  res.json({ data: [...departments], message: "Get all departments" });
}

export function getOneDepartment(req, res) {
  const { id } = req.params;
  const department = Department.get(id);
  if (!department) return res.status(404).json({ message: "Department not found" });

  res.json({ data: department, message: "Get one department" });
}

export function createDepartment(req, res) {
  const { name, abbr } = req.body;

  // check if Department exists
  const exstingDepartment = Department.get(abbr);
  if (exstingDepartment) res.status(409).json({ message: "This Department already exists" });
  const id = generateId();

  Department.set(id, { name, abbr, id });

  res.json({ message: "Department created successfully" });
}
export function updateDepartment(req, res) {
  const { id } = req.params;

  // check if department exists
  const department = Department.get(id);
  if (!department) return res.status(404).json({ message: "Department not found" });

  const { name, abbr } = req.body;

  const newDepartment = { name, abbr };
  Department.set(id, newDepartment);

  res.json({ message: "Department updated successfully", data: newDepartment });
}

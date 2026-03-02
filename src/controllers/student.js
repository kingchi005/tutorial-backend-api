import Department from "../models/department.js";
import Student from "../models/student.js";

export function getStudents(req, res) {
  const students = Student.values();

  res.json({ data: [...students], message: "Get all students" });
}

export function getOneStudent(req, res) {
  const { reg_no } = req.params;
  const student = Student.get(reg_no);
  if (!student) return res.status(404).json({ message: "Student not found" });

  const studentDepartment = Student.get(student.departmentId);

  res.json({ data: { ...student, department: studentDepartment }, message: "Get one student" });
}

export function createStudent(req, res) {
  const { name, departmentId, reg_no } = req.body;

  // check if student exists
  const exstingStudent = Student.get(reg_no);
  if (exstingStudent) res.status(409).json({ message: "Student with this registration number already exists" });

  // check if department exists
  const existingDepartment = Department.get(departmentId);
  if (!existingDepartment) res.status(404).json({ message: "Provide a valid department ID" });

  Student.set(reg_no, { name, departmentId, reg_no });

  res.json({ message: "Student created successfully" });
}

export function updateStudent(req, res) {
  const { reg_no } = req.params;

  // check if student exists
  const student = Student.get(reg_no);
  if (!student) return res.status(404).json({ message: "Student not found" });

  const { name, departmentId } = req.body;

  const newStudent = { ...student, name, departmentId };
  Student.set(reg_no, newStudent);

  res.json({ message: "Student updated successfully", data: newStudent });
}

export function deleteStudent(req, res) {
  const { reg_no } = req.params;
  const student = Student.get(reg_no);
  if (!student) return res.status(404).json({ message: "Student not found" });

  Student.delete(reg_no);

  res.json({ message: "Student deleted successfully" });
}

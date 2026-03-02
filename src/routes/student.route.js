import { Router } from "express";
import { createStudent, deleteStudent, getOneStudent, getStudents, updateStudent } from "../controllers/student.js";

const studentRoute = Router();

studentRoute.get("/", getStudents);
studentRoute.get("/:reg_no", getOneStudent);
studentRoute.post("/", createStudent);
studentRoute.put("/:reg_no", updateStudent);
studentRoute.delete("/:reg_no", deleteStudent);

export default studentRoute;

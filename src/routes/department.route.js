import { Router } from "express";
import { createDepartment, getOneDepartment, getDepartments, updateDepartment } from "../controllers/department.js";

const departmentRoute = Router();
departmentRoute.get("/", getDepartments);
departmentRoute.get("/:id", getOneDepartment);
departmentRoute.post("/", createDepartment);
departmentRoute.put("/:id", updateDepartment);
export default departmentRoute;

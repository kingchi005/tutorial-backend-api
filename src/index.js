import express from "express";
import studentRoute from "./routes/student.route.js";
import resultRoute from "./routes/result.route.js";
import departmentRoute from "./routes/department.route.js";
import courseRoute from "./routes/course.route.js";

const PORT = process.env.PORT || 5000;

const app = express();
app.use(express.json());

app.use("/api/students", studentRoute);
app.use("/api/results", resultRoute);
app.use("/api/departments", departmentRoute);
app.use("/api/courses", courseRoute);

// error handling middleware

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});

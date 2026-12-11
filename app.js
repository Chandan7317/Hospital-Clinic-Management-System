require("dotenv").config();
const express = require("express");
const errorMiddleware = require("./src/middlewares/error.middleware");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./src/config/swagger");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const userRouter = require("./src/routes/user.route");
const doctorRoute = require("./src/routes/doctor.route");
const patientRoute = require("./src/routes/patient.routes");
const appointmentRoute = require("./src/routes/appointment.route");
const medicalRecordRoutes = require("./src/routes/medicalRecord.routes");

const app = express();

//& middleware
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(morgan("dev"));
app.use(cookieParser());
const SWAGGER_CDN_BASE =
  "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.18.2";

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customCssUrl: `${SWAGGER_CDN_BASE}/swagger-ui.min.css`,
    customJs: [
      `${SWAGGER_CDN_BASE}/swagger-ui-bundle.min.js`,
      `${SWAGGER_CDN_BASE}/swagger-ui-standalone-preset.min.js`,
    ],
  }),
);

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Hospital Management System API is running",
    docs: "/api-docs",
  });
});

//& api routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/doctor", doctorRoute);
app.use("/api/v1/patient", patientRoute);
app.use("/api/v1/appointment", appointmentRoute);
app.use("/api/v1/medicalRecord", medicalRecordRoutes);

//& ─── error middleware ───────────────────────────────────────────────────────────────────
app.use(errorMiddleware);

module.exports = app;

require("dotenv").config();
const express = require("express");
const errorMiddleware = require("./src/middlewares/error.middleware");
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

const swaggerHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hospital Management System API</title>
    <link rel="stylesheet" href="${SWAGGER_CDN_BASE}/swagger-ui.min.css" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="${SWAGGER_CDN_BASE}/swagger-ui-bundle.min.js"></script>
    <script src="${SWAGGER_CDN_BASE}/swagger-ui-standalone-preset.min.js"></script>
    <script>
      window.onload = function () {
        SwaggerUIBundle({
          url: "/api-docs.json",
          dom_id: "#swagger-ui",
          presets: [SwaggerUIBundle.presets.apis, SwaggerUIStandalonePreset],
          layout: "StandaloneLayout",
        });
      };
    </script>
  </body>
</html>`;

app.get("/api-docs.json", (_req, res) => {
  res.status(200).json(swaggerSpec);
});

app.get(["/api-docs", "/api-docs/"], (_req, res) => {
  res.status(200).type("html").send(swaggerHtml);
});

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

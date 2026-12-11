const path = require("path");
const swaggerJsDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Hospital Management System API",
      version: "1.0.0",
      description: "HMS Backend API Documentation",
    },
    servers: [
      {
        url: "/",
        description: "Current Server",
      },
      {
        url: "http://localhost:9000",
        description: "Local Server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },

  apis: [
    path.join(__dirname, "../routes/user.route.js"),
    path.join(__dirname, "../routes/doctor.route.js"),
    path.join(__dirname, "../routes/patient.routes.js"),
    path.join(__dirname, "../routes/appointment.route.js"),
    path.join(__dirname, "../routes/medicalRecord.routes.js"),
  ],
};

const swaggerSpec = swaggerJsDoc(options);

module.exports = swaggerSpec;

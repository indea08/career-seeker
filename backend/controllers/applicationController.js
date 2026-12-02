const db = require("../config/db");

// Retrieve all job applications
async function getApplications(req, res) {
  try {
    const [applications] = await db.query(`
            SELECT
                id,
                company_name,
                job_title,
                date_applied,
                expected_salary,
                status
            FROM applications
            ORDER BY date_applied DESC, id DESC
        `);

    res.status(200).json(applications);
  } catch (error) {
    console.error("Error retrieving applications:", error.code);

    res.status(500).json({
      error: "Failed to retrieve applications",
    });
  }
}

// Create a new job application
async function createApplication(req, res) {
  try {
    const {
      company_name,
      job_title,
      date_applied,
      expected_salary,
      status = "Applied",
    } = req.body || {};

    // Validate required fields
    if (
      typeof company_name !== "string" ||
      !company_name.trim() ||
      typeof job_title !== "string" ||
      !job_title.trim() ||
      typeof date_applied !== "string" ||
      !date_applied.trim()
    ) {
      return res.status(400).json({
        error: "Company name, job title, and date applied are required",
      });
    }

    // Validate text length
    if (company_name.trim().length > 150 || job_title.trim().length > 150) {
      return res.status(400).json({
        error: "Company name and job title cannot exceed 150 characters",
      });
    }

    // Validate application date
    const parsedDate = new Date(date_applied);

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(date_applied) ||
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== date_applied ||
      date_applied < "1000-01-01"
    ) {
      return res.status(400).json({
        error: "Date applied must be a valid date in YYYY-MM-DD format",
      });
    }

    // Validate application status
    const validStatuses = [
      "Applied",
      "Under Review",
      "Interview",
      "Offer Received",
      "Rejected",
      "Withdrawn",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        error: "Invalid application status",
      });
    }

    // Validate optional salary
    const salary =
      expected_salary === undefined ||
      expected_salary === null ||
      expected_salary === ""
        ? null
        : expected_salary;

    if (
      salary !== null &&
      (typeof salary !== "number" ||
        !Number.isFinite(salary) ||
        salary < 0 ||
        salary > 9999999999.99)
    ) {
      return res.status(400).json({
        error: "Expected salary must be a valid non-negative number",
      });
    }

    // Insert the application into MySQL
    const [result] = await db.execute(
      `INSERT INTO applications
                (company_name, job_title, date_applied,
                 expected_salary, status)
             VALUES (?, ?, ?, ?, ?)`,
      [company_name.trim(), job_title.trim(), date_applied, salary, status],
    );

    res.status(201).json({
      message: "Application created successfully",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error creating application:", error.code);

    res.status(500).json({
      error: "Failed to create application",
    });
  }
}

// Update an existing job application
async function updateApplication(req, res) {
  try {
    const id = Number(req.params.id);

    // Validate application ID
    if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
      return res.status(400).json({
        error: "Invalid application ID",
      });
    }

    const { company_name, job_title, date_applied, expected_salary, status } =
      req.body || {};

    // Validate required fields
    if (
      typeof company_name !== "string" ||
      !company_name.trim() ||
      typeof job_title !== "string" ||
      !job_title.trim() ||
      typeof date_applied !== "string" ||
      !date_applied.trim()
    ) {
      return res.status(400).json({
        error: "Company name, job title, and date applied are required",
      });
    }

    // Validate text length
    if (company_name.trim().length > 150 || job_title.trim().length > 150) {
      return res.status(400).json({
        error: "Company name and job title cannot exceed 150 characters",
      });
    }

    // Validate application date
    const parsedDate = new Date(date_applied);

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(date_applied) ||
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== date_applied ||
      date_applied < "1000-01-01"
    ) {
      return res.status(400).json({
        error: "Date applied must be a valid date in YYYY-MM-DD format",
      });
    }

    // Validate application status
    const validStatuses = [
      "Applied",
      "Under Review",
      "Interview",
      "Offer Received",
      "Rejected",
      "Withdrawn",
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        error: "Invalid application status",
      });
    }

    // Validate optional salary
    const salary =
      expected_salary === undefined ||
      expected_salary === null ||
      expected_salary === ""
        ? null
        : expected_salary;

    if (
      salary !== null &&
      (typeof salary !== "number" ||
        !Number.isFinite(salary) ||
        salary < 0 ||
        salary > 9999999999.99)
    ) {
      return res.status(400).json({
        error: "Expected salary must be a valid non-negative number",
      });
    }

    // Update the application in MySQL
    const [result] = await db.execute(
      `UPDATE applications
             SET company_name = ?,
                 job_title = ?,
                 date_applied = ?,
                 expected_salary = ?,
                 status = ?
             WHERE id = ?`,
      [company_name.trim(), job_title.trim(), date_applied, salary, status, id],
    );

    // Verify that the application exists
    if (result.affectedRows === 0) {
      const [records] = await db.execute(
        "SELECT id FROM applications WHERE id = ?",
        [id],
      );

      if (records.length === 0) {
        return res.status(404).json({
          error: "Application not found",
        });
      }
    }

    res.status(200).json({
      message: "Application updated successfully",
      id: id,
    });
  } catch (error) {
    console.error("Error updating application:", error.code);

    res.status(500).json({
      error: "Failed to update application",
    });
  }
}

// Delete a job application
async function deleteApplication(req, res) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
      return res.status(400).json({
        error: "Invalid application ID",
      });
    }

    const [result] = await db.execute("DELETE FROM applications WHERE id = ?", [
      id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        error: "Application not found",
      });
    }

    res.status(200).json({
      message: "Application deleted successfully",
      id: id,
    });
  } catch (error) {
    console.error("Error deleting application:", error.code);

    res.status(500).json({
      error: "Failed to delete application",
    });
  }
}

module.exports = {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
};

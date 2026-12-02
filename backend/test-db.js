const db = require("./config/db");

async function testDatabase() {
  try {
    const [connectionInfo] = await db.query(`
            SELECT
                DATABASE() AS database_name,
                CURRENT_USER() AS authenticated_user,
                VERSION() AS mysql_version
        `);

    console.log("Database connection successful!");
    console.table(connectionInfo);

    const [applications] = await db.query(`
            SELECT
                id,
                company_name,
                job_title,
                date_applied,
                expected_salary,
                status
            FROM applications
            ORDER BY date_applied DESC
        `);

    console.log("Application records:");
    console.table(applications);

    console.log("Total applications:", applications.length);
  } catch (error) {
    console.error("Database connection or query failed.");
    console.error("Error code:", error.code);
    console.error("Error message:", error.message);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
}

testDatabase();

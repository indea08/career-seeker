-- Sample Database Records

USE career_seeker_db;

START TRANSACTION;

INSERT INTO applications (
    company_name,
    job_title,
    date_applied,
    expected_salary,
    status
)
VALUES
    ('Microsoft', 'Cloud Engineer',
     '2026-12-01', 95000.00, 'Interview'),

    ('Amazon', 'Systems Administrator',
     '2026-11-28', 85000.00, 'Applied'),

    ('Capital One', 'IT Analyst',
     '2026-11-25', 80000.00, 'Rejected'),

    ('Google', 'Cloud Support Engineer',
     '2026-11-30', 105000.00, 'Under Review'),

    ('Booz Allen Hamilton', 'IT Specialist',
     '2026-11-20', 75000.00, 'Offer Received'),

    ('Deloitte', 'Technology Consultant',
     '2026-11-18', NULL, 'Withdrawn');

COMMIT;

<script setup>
import { ref, computed, onMounted } from "vue";

// Application data
const applications = ref([]);
const editingId = ref(null);
const successMessage = ref("");
const errorMessage = ref("");
const loading = ref(false);
const saving = ref(false);

// Available application statuses
const statuses = [
  "Applied",
  "Under Review",
  "Interview",
  "Offer Received",
  "Rejected",
  "Withdrawn",
];

// Form fields
function emptyForm() {
  return {
    company_name: "",
    job_title: "",
    date_applied: "",
    expected_salary: "",
    status: "Applied",
  };
}

const form = ref(emptyForm());

// Filtering and sorting
const sortOrder = ref("newest");
const statusFilter = ref("");
const minimumSalary = ref("");

// Send requests to the Express API
async function apiRequest(endpoint, options = {}) {
  const response = await fetch(endpoint, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

// GET: Retrieve all applications
async function fetchApplications() {
  loading.value = true;

  try {
    applications.value = await apiRequest("/api/applications");
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    loading.value = false;
  }
}

// POST or PUT: Save an application
async function saveApplication() {
  successMessage.value = "";
  errorMessage.value = "";
  saving.value = true;

  const payload = { ...form.value };

  if (payload.expected_salary === "" || payload.expected_salary === null) {
    payload.expected_salary = null;
  } else {
    payload.expected_salary = Number(payload.expected_salary);
  }

  const isEditing = editingId.value !== null;
  let endpoint = "/api/applications";

  if (isEditing) {
    endpoint = `/api/applications/${editingId.value}`;
  }
  try {
    await apiRequest(endpoint, {
      method: isEditing ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    successMessage.value = isEditing
      ? "Application updated successfully!"
      : "Application added successfully!";

    resetForm();
    await fetchApplications();
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    saving.value = false;
  }
}

// Populate the form when editing
function editApplication(application) {
  editingId.value = application.id;

  form.value = {
    company_name: application.company_name,
    job_title: application.job_title,
    date_applied: application.date_applied,
    expected_salary: application.expected_salary ?? "",
    status: application.status,
  };

  successMessage.value = "";
  errorMessage.value = "";

  document.getElementById("dashboard")?.scrollIntoView({ behavior: "smooth" });
}

// DELETE: Remove an application
async function deleteApplication(application) {
  const confirmed = window.confirm(
    `Delete your ${application.company_name} application?`,
  );

  if (!confirmed) return;

  successMessage.value = "";
  errorMessage.value = "";

  try {
    await apiRequest(`/api/applications/${application.id}`, {
      method: "DELETE",
    });

    if (editingId.value === application.id) {
      resetForm();
    }

    successMessage.value = "Application deleted successfully!";

    await fetchApplications();
  } catch (error) {
    errorMessage.value = error.message;
  }
}

// Reset the application form
function resetForm() {
  form.value = emptyForm();
  editingId.value = null;
}

// Filter and sort applications
const filteredApplications = computed(() => {
  let results = [...applications.value];

  if (statusFilter.value) {
    results = results.filter(
      (application) => application.status === statusFilter.value,
    );
  }

  if (minimumSalary.value !== "") {
    results = results.filter(
      (application) =>
        application.expected_salary !== null &&
        Number(application.expected_salary) >= Number(minimumSalary.value),
    );
  }

  results.sort((a, b) => {
    if (sortOrder.value === "newest") {
      return b.date_applied.localeCompare(a.date_applied);
    }

    return a.date_applied.localeCompare(b.date_applied);
  });
  return results;
});

// Reset filters
function clearFilters() {
  sortOrder.value = "newest";
  statusFilter.value = "";
  minimumSalary.value = "";
}

// Format salary as US currency
function formatSalary(salary) {
  if (salary === null || salary === "") {
    return "Not specified";
  }

  return Number(salary).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  });
}

// Format application date
function formatDate(date) {
  const [year, month, day] = date.split("-");
  return `${month}/${day}/${year}`;
}

// Generate a CSS class for each status
function statusClass(status) {
  return "status-" + status.toLowerCase().replaceAll(" ", "-");
}

// Load applications when the website opens
onMounted(fetchApplications);
</script>

<template>
  <!-- Navigation -->
  <nav class="navbar career-navbar">
    <div class="container">
      <a class="navbar-brand" href="#dashboard"> Career Seeker </a>

      <div class="d-flex gap-4">
        <a class="nav-link" href="#dashboard"> Dashboard </a>

        <a class="nav-link" href="#applications"> Applications </a>
      </div>
    </div>
  </nav>

  <main class="container py-5">
    <!-- Page heading -->
    <section id="dashboard" class="mb-4">
      <h1>Job Application Tracker</h1>
      <p class="page-description">
        Track and manage your career opportunities.
      </p>
    </section>

    <!-- Success and error messages -->
    <div v-if="successMessage" class="alert alert-success" role="status">
      {{ successMessage }}
    </div>

    <div v-if="errorMessage" class="alert alert-danger" role="alert">
      {{ errorMessage }}
    </div>

    <!-- Add and edit application form -->
    <section class="card application-card p-4 mb-5">
      <h2 class="h4 mb-4">
        {{ editingId !== null ? "Edit Application" : "Add Application" }}
      </h2>

      <form @submit.prevent="saveApplication">
        <div class="row g-3">
          <div class="col-md-6">
            <label for="company" class="form-label"> Company Name </label>
            <input
              id="company"
              v-model.trim="form.company_name"
              class="form-control"
              placeholder="Enter company name"
              maxlength="150"
              required
            />
          </div>

          <div class="col-md-6">
            <label for="job" class="form-label"> Job Title </label>
            <input
              id="job"
              v-model.trim="form.job_title"
              class="form-control"
              placeholder="Enter job title"
              maxlength="150"
              required
            />
          </div>

          <div class="col-md-6">
            <label for="date" class="form-label"> Date Applied </label>
            <input
              id="date"
              v-model="form.date_applied"
              type="date"
              class="form-control"
              required
            />
          </div>

          <div class="col-md-6">
            <label for="salary" class="form-label"> Expected Salary ($) </label>
            <input
              id="salary"
              v-model="form.expected_salary"
              type="number"
              class="form-control"
              placeholder="Enter annual salary"
              min="0"
              max="9999999999.99"
              step="0.01"
            />
          </div>

          <div class="col-md-6">
            <label for="status" class="form-label"> Status </label>
            <select
              id="status"
              v-model="form.status"
              class="form-select"
              required
            >
              <option v-for="status in statuses" :key="status" :value="status">
                {{ status }}
              </option>
            </select>
          </div>

          <div class="col-12 mt-4">
            <button
              type="submit"
              class="btn btn-primary btn-pink"
              :disabled="saving"
            >
              {{
                saving
                  ? "Saving..."
                  : editingId !== null
                    ? "Save Changes"
                    : "+ Add Application"
              }}
            </button>

            <button
              v-if="editingId !== null"
              type="button"
              class="btn btn-outline-secondary ms-2"
              @click="resetForm"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </section>

    <!-- Applications section -->
    <section id="applications">
      <h2 class="h3 mb-4">My Applications</h2>

      <!-- Sorting and filtering -->
      <div class="row g-3 mb-4">
        <div class="col-md-3">
          <label for="sort" class="form-label"> Sort By </label>
          <select id="sort" v-model="sortOrder" class="form-select">
            <option value="newest">Newest to Oldest</option>
            <option value="oldest">Oldest to Newest</option>
          </select>
        </div>

        <div class="col-md-3">
          <label for="filter" class="form-label"> Filter by Status </label>
          <select id="filter" v-model="statusFilter" class="form-select">
            <option value="">All Statuses</option>
            <option v-for="status in statuses" :key="status" :value="status">
              {{ status }}
            </option>
          </select>
        </div>

        <div class="col-md-3">
          <label for="minimum" class="form-label"> Minimum Salary ($) </label>
          <input
            id="minimum"
            v-model="minimumSalary"
            type="number"
            class="form-control"
            placeholder="Any salary"
            min="0"
          />
        </div>

        <div class="col-md-3 d-flex align-items-end">
          <button class="btn btn-outline-secondary" @click="clearFilters">
            Clear Filters
          </button>
        </div>
      </div>

      <!-- Applications table -->
      <div class="card application-card">
        <div class="table-responsive">
          <table class="table align-middle mb-0">
            <thead>
              <tr>
                <th>Company</th>
                <th>Job Title</th>
                <th>Date Applied</th>
                <th>Salary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              <tr v-if="loading">
                <td colspan="6" class="text-center p-4">
                  Loading applications...
                </td>
              </tr>

              <tr v-else-if="filteredApplications.length === 0">
                <td colspan="6" class="text-center p-4">
                  No applications found.
                </td>
              </tr>

              <tr
                v-for="application in filteredApplications"
                v-else
                :key="application.id"
              >
                <td>{{ application.company_name }}</td>

                <td>{{ application.job_title }}</td>

                <td>
                  {{ formatDate(application.date_applied) }}
                </td>

                <td>
                  {{ formatSalary(application.expected_salary) }}
                </td>

                <td>
                  <span
                    class="application-status"
                    :class="statusClass(application.status)"
                  >
                    {{ application.status }}
                  </span>
                </td>

                <td>
                  <div class="d-flex gap-2">
                    <button
                      class="btn btn-sm btn-outline-primary btn-edit"
                      @click="editApplication(application)"
                    >
                      Edit
                    </button>

                    <button
                      class="btn btn-sm btn-outline-danger"
                      @click="deleteApplication(application)"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <p class="application-count mt-3">
        Showing {{ filteredApplications.length }} of
        {{ applications.length }} applications
      </p>
    </section>
  </main>

  <footer class="career-footer text-center py-4">
    Career Seeker | Your next opportunity starts here.
  </footer>
</template>

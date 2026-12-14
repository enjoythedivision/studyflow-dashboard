import { getAuthHeaders, authFetch } from "./authApi";
import { API_BASE_URL } from "./apiConfig";

const API_URL = `${API_BASE_URL}/api/Courses`;

export async function getCourses() {
  const response = await authFetch(API_URL, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch courses");
  }

  return response.json();
}

export async function addCourse(course) {
  const response = await authFetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(course),
  });

  if (!response.ok) {
    throw new Error("Failed to add course");
  }
}

export async function updateCourse(courseToEdit) {
  const response = await authFetch(`${API_URL}/${courseToEdit.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(courseToEdit),
  });

  if (!response.ok) {
    throw new Error("Failed to update course");
  }
}

export async function deleteCourse(id) {
  const response = await authFetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Failed to delete course");
  }
}

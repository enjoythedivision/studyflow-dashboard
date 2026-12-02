import { useState, useEffect } from "react";
import {
  getCourses,
  addCourse,
  updateCourse,
  deleteCourse,
} from "../api/coursesApi";

export default function useCourses(user) {
  const [courses, setCourses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState("");

  // Course form state
  const [course, setCourse] = useState({
    title: "",
    progress: 0,
    difficulty: "Beginner",
    notes: "",
  });

  // Get Courses
  useEffect(() => {
    async function loadCourses() {
      setIsLoading(true);
      setError("");
      setMessage("");

      try {
        const data = await getCourses();
        setCourses(data);
      } catch (error) {
        setError(error.message);
        setMessage(error.message);
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }

    if (user) {
      loadCourses();
    }
  }, [user]);

  //Helper function for clearing form state
  function resetCourseForm() {
    setFormError("");
    setCourse({
      title: "",
      progress: 0,
      difficulty: "Beginner",
      notes: "",
    });

    setEditingId(null);
  }

  async function refreshCourses() {
    const data = await getCourses();
    setCourses(data);
    setError("");
  }

  function validateCourseTitle() {
    if (!course.title.trim()) {
      setFormError("Please enter a course title.");
      return false;
    }

    setFormError("");
    return true;
  }

  // Handler for form
  const handleChange = (e) => {
    if (isSaving) return;

    if (e.target.name === "title" && e.target.value.trim()) {
      setFormError("");
    }

    setCourse({
      ...course,
      [e.target.name]:
        e.target.name === "progress" ? Number(e.target.value) : e.target.value,
    });
  };

  // Create Course
  const handleAddCourse = async (e) => {
    e.preventDefault();

    if (isSaving || isLoading) return;
    if (!validateCourseTitle()) return;

    setMessage("");
    setIsSaving(true);

    try {
      await addCourse(course);
      resetCourseForm();
      await refreshCourses();
      setMessage("Course added successfully.");
    } catch (error) {
      setMessage(error.message);
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  //Update Course
  const handleEditCourse = (courseToEdit) => {
    if (isSaving) return;

    setFormError("");
    setCourse(courseToEdit);
    setEditingId(courseToEdit.id);
  };

  const handleUpdateCourse = async (e) => {
    e.preventDefault();

    if (isSaving || isLoading) return;

    if (!validateCourseTitle()) return;

    setMessage("");
    setIsSaving(true);

    try {
      await updateCourse(course);
      resetCourseForm();
      await refreshCourses();
      setMessage("Course updated successfully.");
    } catch (error) {
      setMessage(error.message);
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  //Delete Course
  const handleDeleteCourse = async (id) => {
    if (isSaving || isLoading) return;

    setMessage("");
    setIsSaving(true);

    try {
      await deleteCourse(id);
      if (editingId === id) {
        resetCourseForm();
      }
      await refreshCourses();
      setMessage("Course deleted successfully.");
    } catch (error) {
      setMessage(error.message);
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  //Clear All
  const handleClearCourses = async () => {
    if (isSaving || isLoading) return;

    setMessage("");
    setIsSaving(true);

    try {
      const coursesToDelete = await getCourses();

      for (const course of coursesToDelete) {
        await deleteCourse(course.id);

        if (editingId === course.id) {
          resetCourseForm();
        }
      }
      setMessage("All courses cleared successfully.");
    } catch (error) {
      setMessage(error.message);
      console.error(error);
    } finally {
      try {
        await refreshCourses();
      } catch (error) {
        setMessage(error.message);
        console.error(error);
      } finally {
        setIsSaving(false);
      }
    }
  };

  return {
    courses,
    course,
    editingId,
    isLoading,
    isSaving,
    formError,
    error,
    message,
    handleChange,
    handleAddCourse,
    handleEditCourse,
    handleUpdateCourse,
    handleDeleteCourse,
    handleClearCourses,
    resetCourseForm,
  };
}

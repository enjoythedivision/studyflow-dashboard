import { useState } from "react";
import useCourses from "../hooks/useCourses";
import { filterCourses, getCourseStats } from "../utils/courseStats";
import CourseForm from "../components/CourseForm";
import StatsSection from "../components/StatsSection";
import CourseList from "../components/CourseList";
import Sidebar from "../components/Sidebar";

export default function Dashboard({ user, onLogout }) {
  const [search, setSearch] = useState("");
  const {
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
    resetCourseForm
  } = useCourses(user);

  const filteredCourses = filterCourses(courses, search);
  const { overallProgress, completedCourses } = getCourseStats(courses);

  return (
    <div className="dashboard-layout">
      <Sidebar user={user} onLogout={onLogout} />
      <main className="dashboard">
        <input
          className="search"
          type="search"
          aria-label="Search courses"
          placeholder="Search for a course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <StatsSection
          courses={courses}
          overallProgress={overallProgress}
          completedCourses={completedCourses}
        />

        {message && (
          <p className="feedback-message" role="status">
            {message}
          </p>
        )}

        <div className="dashboard-content">
          <section className="form-section">
            <CourseForm
              course={course}
              handleChange={handleChange}
              handleAddCourse={handleAddCourse}
              handleUpdateCourse={handleUpdateCourse}
              editingId={editingId}
              isSaving={isSaving}
              formError={formError}
              isLoading={isLoading}
              resetCourseForm={resetCourseForm}
            />
          </section>

          <CourseList
            courses={filteredCourses}
            search={search}
            isLoading={isLoading}
            isSaving={isSaving}
            error={error}
            onDelete={handleDeleteCourse}
            onEdit={handleEditCourse}
            onClear={handleClearCourses}
          />
        </div>
      </main>
    </div>
  );
}

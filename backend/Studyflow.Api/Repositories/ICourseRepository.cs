using Studyflow.Api.Models;

namespace Studyflow.Api.Repositories;

public interface ICourseRepository
{
    Task<List<Course>> GetCoursesAsync(string userId);
    Task<Course?> GetCourseAsync(int id, string userId);
    Task AddCourseAsync(Course course, string userId);
    Task<bool> UpdateCourseAsync(Course course, string userId);
    Task<bool> DeleteCourseAsync(int id, string userId);
}

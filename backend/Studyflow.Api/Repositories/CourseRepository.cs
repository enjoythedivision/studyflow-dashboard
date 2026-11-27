using Microsoft.EntityFrameworkCore;
using Studyflow.Api.Models;

namespace Studyflow.Api.Repositories;

public class CourseRepository : ICourseRepository
{
    private readonly AppDbContext _context;

    public CourseRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Course>> GetCoursesAsync(string userId)
    {
        return await _context.Courses
            .Where(course => course.UserId == userId)
            .ToListAsync();
    }

    public async Task<Course?> GetCourseAsync(int id, string userId)
    {
        return await _context.Courses
            .FirstOrDefaultAsync(course => course.Id == id && course.UserId == userId);
    }

    public async Task AddCourseAsync(Course course, string userId)
    {
        course.UserId = userId;
        _context.Courses.Add(course);
        await _context.SaveChangesAsync();
    }

    public async Task<bool> UpdateCourseAsync(Course course, string userId)
    {
        var existingCourse = await GetCourseAsync(course.Id, userId);
        if (existingCourse == null)
        {
            return false;
        }

        existingCourse.Title = course.Title;
        existingCourse.Notes = course.Notes;
        existingCourse.Difficulty = course.Difficulty;
        existingCourse.Progress = course.Progress;

        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteCourseAsync(int id, string userId)
    {
        var course = await GetCourseAsync(id, userId);
        if (course == null)
        {
            return false;
        }

        _context.Courses.Remove(course);
        await _context.SaveChangesAsync();
        return true;
    }
}

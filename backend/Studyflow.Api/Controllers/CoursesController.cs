using Microsoft.AspNetCore.Mvc;
using Studyflow.Api.Repositories;
using Studyflow.Api.Models;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace Studyflow.Api.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class CoursesController : ControllerBase
    {
        private readonly ICourseRepository _courseRepository;

        public CoursesController(ICourseRepository courseRepository)
        {
            _courseRepository = courseRepository;
        }

        private string? GetUserId()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            return userId;
        }

        // GET: api/Courses
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Course>>> GetCourses()
        {
            var userId = GetUserId();
            if (userId is not null)
            {
                return await _courseRepository.GetCoursesAsync(userId);
            }
            else return Unauthorized();
        }

        // GET: api/Courses/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Course>> GetCourse(int id)
        {
            var userId = GetUserId();
            if (userId is not null)
            {
                var course = await _courseRepository.GetCourseAsync(id, userId);

                if (course == null)
                {
                    return NotFound();
                }

                return course;
            }
            else return Unauthorized();
        }

        // PUT: api/Courses/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutCourse(int id, Course course)
        {
            if (id != course.Id)
            {
                return BadRequest();
            }

            var userId = GetUserId();
            if (userId is not null)
            {
                var updated = await _courseRepository.UpdateCourseAsync(course, userId);
                if (!updated)
                {
                    return NotFound();
                }

                return NoContent();
            }
            else return Unauthorized();
        }

        // POST: api/Courses
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Course>> PostCourse(Course course)
        {
            var userId = GetUserId();
            if (userId is not null)
            {
                await _courseRepository.AddCourseAsync(course, userId);

                return CreatedAtAction(
                    nameof(GetCourse),
                    new { id = course.Id },
                    course
                );
            }
            else return Unauthorized();
        }

        // DELETE: api/Courses/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCourse(int id)
        {
            var userId = GetUserId();
            if (userId is not null)
            {
                var deleted = await _courseRepository.DeleteCourseAsync(id, userId);
                if (!deleted)
                {
                    return NotFound();
                }

                return NoContent();
            }
            else return Unauthorized();
        }
    }
}

using LibraryApi.Models;
using LibraryApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace LibraryApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BooksController(BookService bookService) : ControllerBase
{
    /// <summary>
    /// Returns all books, with optional search and availability filter.
    /// Pagination is done client-side for this prototype; a production version
    /// would accept page/pageSize query params here.
    /// </summary>
    [HttpGet]
    public ActionResult<IEnumerable<Book>> GetBooks(
        [FromQuery] string? search,
        [FromQuery] bool? available)
    {
        var books = bookService.GetAll();

        if (!string.IsNullOrWhiteSpace(search))
            books = books
                .Where(b => b.Title.Contains(search, StringComparison.OrdinalIgnoreCase))
                .ToList();

        if (available.HasValue)
            books = books.Where(b => b.IsAvailable == available.Value).ToList();

        return Ok(books);
    }

    [HttpGet("{id:guid}")]
    public ActionResult<Book> GetBook(Guid id)
    {
        var book = bookService.GetById(id);
        return book is null ? NotFound() : Ok(book);
    }

    [HttpPost]
    public ActionResult<Book> CreateBook([FromBody] CreateBookRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title) || string.IsNullOrWhiteSpace(request.Owner))
            return BadRequest("Title and Owner are required.");

        var book = bookService.Add(request);
        return CreatedAtAction(nameof(GetBook), new { id = book.Id }, book);
    }

    [HttpPatch("{id:guid}/availability")]
    public ActionResult<Book> UpdateAvailability(Guid id, [FromBody] UpdateAvailabilityRequest request)
    {
        var book = bookService.UpdateAvailability(id, request.IsAvailable);
        return book is null ? NotFound() : Ok(book);
    }

    [HttpDelete("{id:guid}")]
    public IActionResult DeleteBook(Guid id)
    {
        return bookService.Delete(id) ? NoContent() : NotFound();
    }
}

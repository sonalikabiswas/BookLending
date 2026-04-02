using LibraryApi.Models;

namespace LibraryApi.Services;

/// <summary>
/// In-memory book store. In production this would be backed by a database.
/// Thread-safe via lock for concurrent requests.
/// </summary>
public class BookService
{
    private readonly List<Book> _books = new(SeedData());
    private readonly object _lock = new();

    public IReadOnlyList<Book> GetAll() 
    {
        lock (_lock) return _books.ToList();
    }

    public Book? GetById(Guid id)
    {
        lock (_lock) return _books.FirstOrDefault(b => b.Id == id);
    }

    public Book Add(CreateBookRequest request)
    {
        var book = new Book { Title = request.Title, Owner = request.Owner };
        lock (_lock) _books.Add(book);
        return book;
    }

    public Book? UpdateAvailability(Guid id, bool isAvailable)
    {
        lock (_lock)
        {
            var book = _books.FirstOrDefault(b => b.Id == id);
            if (book is null) return null;
            book.IsAvailable = isAvailable;
            return book;
        }
    }

    public bool Delete(Guid id)
    {
        lock (_lock)
        {
            var book = _books.FirstOrDefault(b => b.Id == id);
            if (book is null) return false;
            _books.Remove(book);
            return true;
        }
    }

    private static List<Book> SeedData() =>
    [
        new() { Title = "Clean Code", Owner = "Alice",  IsAvailable = true },
        new() { Title = "The Pragmatic Programmer", Owner = "Bob", IsAvailable = false },
        new() { Title = "Designing Data-Intensive Applications", Owner = "Carol", IsAvailable = true },
        new() { Title = "Domain-Driven Design", Owner = "Alice", IsAvailable = true },
        new() { Title = "Refactoring", Owner = "Dave", IsAvailable = false },
        new() { Title = "The Phoenix Project", Owner = "Eve", IsAvailable = true },
        new() { Title = "Continuous Delivery", Owner = "Bob", IsAvailable = true },
        new() { Title = "Working Effectively with Legacy Code", Owner = "Carol", IsAvailable = false },
        new() { Title = "Head First Design Patterns", Owner = "Dave", IsAvailable = true },
        new() { Title = "Code Complete", Owner = "Eve", IsAvailable= true },
        new() { Title = "The Myth", Owner = "Alice", IsAvailable = true }
    ];
}

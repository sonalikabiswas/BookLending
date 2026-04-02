namespace LibraryApi.Models;

public class Book
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public required string Title { get; set; }
    public required string Owner { get; set; }
    public bool IsAvailable { get; set; } = true;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class CreateBookRequest
{
    public required string Title { get; set; }
    public required string Owner { get; set; }
}

public class UpdateAvailabilityRequest
{
    public bool IsAvailable { get; set; }
}

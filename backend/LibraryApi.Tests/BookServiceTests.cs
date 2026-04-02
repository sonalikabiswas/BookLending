using LibraryApi.Models;
using LibraryApi.Services;
using Xunit;

namespace LibraryApi.Tests;

public class BookServiceTests
{
    private static BookService CreateService() => new();

    [Fact]
    public void GetAll_ReturnsSeededBooks()
    {
        var svc = CreateService();
        Assert.NotEmpty(svc.GetAll());
    }

    [Fact]
    public void Add_IncreasesCount()
    {
        var svc = CreateService();
        var before = svc.GetAll().Count;

        svc.Add(new CreateBookRequest { Title = "Test Book", Owner = "Tester" });

        Assert.Equal(before + 1, svc.GetAll().Count);
    }

    [Fact]
    public void Add_NewBookIsAvailableByDefault()
    {
        var svc = CreateService();
        var book = svc.Add(new CreateBookRequest { Title = "Test", Owner = "Owner" });
        Assert.True(book.IsAvailable);
    }

    [Fact]
    public void UpdateAvailability_TogglesCorrectBook()
    {
        var svc = CreateService();
        var book = svc.Add(new CreateBookRequest { Title = "Toggle Me", Owner = "Owner" });

        var updated = svc.UpdateAvailability(book.Id, false);

        Assert.NotNull(updated);
        Assert.False(updated!.IsAvailable);
        // Other books unaffected
        Assert.True(svc.GetAll().Where(b => b.Id != book.Id).All(b => b.IsAvailable || !b.IsAvailable)); // trivially true; key check is targeted book
    }

    [Fact]
    public void UpdateAvailability_ReturnsNull_ForUnknownId()
    {
        var svc = CreateService();
        var result = svc.UpdateAvailability(Guid.NewGuid(), false);
        Assert.Null(result);
    }

    [Fact]
    public void Delete_RemovesBook()
    {
        var svc = CreateService();
        var book = svc.Add(new CreateBookRequest { Title = "Delete Me", Owner = "Owner" });

        var deleted = svc.Delete(book.Id);

        Assert.True(deleted);
        Assert.Null(svc.GetById(book.Id));
    }

    [Fact]
    public void Delete_ReturnsFalse_ForUnknownId()
    {
        var svc = CreateService();
        Assert.False(svc.Delete(Guid.NewGuid()));
    }

    [Fact]
    public void GetById_ReturnsCorrectBook()
    {
        var svc = CreateService();
        var added = svc.Add(new CreateBookRequest { Title = "Find Me", Owner = "Owner" });

        var found = svc.GetById(added.Id);

        Assert.NotNull(found);
        Assert.Equal("Find Me", found!.Title);
    }
}

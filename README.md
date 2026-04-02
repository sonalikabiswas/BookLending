# Library — Book Lending App
A prototype for the company-wide Crumb-to-Crumb book lending library.

## Stack

- **Backend**: ASP.NET 8 Web API (C#), in-memory store, Swagger UI
- **Frontend**: React 18 + JavaScript, Vite


### Backend

API runs at **http://localhost:5000**  
Swagger UI at **http://localhost:5000/swagger**

### Frontend

App runs at **http://localhost:5173**


## Design Decisions

- **In-memory store**: Sufficient for a prototype.
- **Server-side filtering, client-side pagination**: Search & availability filter are handled by the API (querystring params) so the pattern scales naturally to a database. Pagination is client-side for simplicity given the small dataset.
- **Thread-safe service**: `Lock` on the `List<Book>` because ASP.NET handles requests concurrently. 
- **Tests**: `BookServiceTests` covers the core domain logic (add, toggle, delete, get). 
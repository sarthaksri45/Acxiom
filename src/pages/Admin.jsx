import React, { useState, useEffect } from "react";
import AdminLogin from "../component/Adminlogin";

const Admin = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [section, setSection] = useState("books");
  const [bookName, setBookName] = useState("");
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role === "admin") {
      setLoggedIn(true);
    }
  }, []);

  const addBook = () => {
    if (!bookName || !author) {
      setMessage("All fields are mandatory.");
      return;
    }

    const books = JSON.parse(localStorage.getItem("books")) || [];
    books.push({
      id: Date.now(),
      name: bookName,
      author: author,
      available: true,
    });

    localStorage.setItem("books", JSON.stringify(books));
    setBookName("");
    setAuthor("");
    setMessage("Book added successfully.");
  };

  const books = JSON.parse(localStorage.getItem("books")) || [];
  const issuedBooks =
    JSON.parse(localStorage.getItem("issuedBooks")) || [];

  return (
    <div className="relative">
      {/* 🔐 Admin Login Popup */}
      {!loggedIn && (
        <AdminLogin onSuccess={() => setLoggedIn(true)} />
      )}

      {/* 🔹 Admin Content (blurred until login) */}
      <div
        className={
          loggedIn
            ? "bg-slate-200 min-h-screen p-10"
            : "bg-slate-200 min-h-screen p-10 blur-sm pointer-events-none"
        }
      >
        <h1 className="text-5xl font-bold text-center mb-8">
          Admin Dashboard
        </h1>

        <div className="flex justify-center gap-6 mb-10">
          <button
            onClick={() => setSection("books")}
            className="bg-white px-6 py-2"
          >
            Add Book
          </button>
          <button
            onClick={() => setSection("reports")}
            className="bg-white px-6 py-2"
          >
            Book Report
          </button>
          <button
            onClick={() => setSection("issued")}
            className="bg-white px-6 py-2"
          >
            Issued Books
          </button>
        </div>

        <div className="bg-white p-6 rounded shadow">
          {section === "books" && (
            <>
              <h2 className="text-3xl mb-4">Add Book</h2>
              {message && (
                <p className="text-red-600">{message}</p>
              )}

              <input
                type="text"
                placeholder="Book Name"
                value={bookName}
                onChange={(e) => setBookName(e.target.value)}
                className="border p-2 w-full mb-3"
              />

              <input
                type="text"
                placeholder="Author Name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="border p-2 w-full mb-3"
              />

              <button
                onClick={addBook}
                className="bg-blue-600 text-white px-6 py-2"
              >
                Add Book
              </button>
            </>
          )}

          {section === "reports" && (
            <>
              <h2 className="text-3xl mb-4">Book Report</h2>
              <table className="w-full border">
                <thead>
                  <tr>
                    <th className="border p-2">Book</th>
                    <th className="border p-2">Author</th>
                    <th className="border p-2">Available</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((b) => (
                    <tr key={b.id}>
                      <td className="border p-2">{b.name}</td>
                      <td className="border p-2">{b.author}</td>
                      <td className="border p-2">
                        {b.available ? "Yes" : "No"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {section === "issued" && (
            <>
              <h2 className="text-3xl mb-4">Issued Books</h2>

              {issuedBooks.length === 0 ? (
                <p>No books issued.</p>
              ) : (
                <table className="w-full border">
                  <thead>
                    <tr>
                      <th className="border p-2">Book</th>
                      <th className="border p-2">Author</th>
                      <th className="border p-2">Issued To</th>
                      <th className="border p-2">Issue Date</th>
                      <th className="border p-2">Return Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {issuedBooks.map((b, i) => (
                      <tr key={i}>
                        <td className="border p-2">{b.name}</td>
                        <td className="border p-2">{b.author}</td>
                        <td className="border p-2">{b.issuedTo}</td>
                        <td className="border p-2">{b.issueDate}</td>
                        <td className="border p-2">{b.returnDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;

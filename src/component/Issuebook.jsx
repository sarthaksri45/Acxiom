import React, { useState } from "react";

const IssueBook = () => {
  
  const books = [
    {
      id: 1,
      name: "React Basics",
      author: "Dan Abramov",
      serial: 89765677,
      image:
        "https://images.rawpixel.com/image_png_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvam9iNjgyLTI0NS1wLnBuZw.png",
    },
    {
      id: 2,
      name: "Java Fundamentals",
      author: "James Gosling",
      serial: 89765675,
      image:
        "https://images.rawpixel.com/image_png_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvam9iNjgyLTI0NS1wLnBuZw.png",
    },
    {
      id: 3,
      name: "DBMS Concepts",
      author: "Korth",
      serial: 89765679,
      image:
        "https://images.rawpixel.com/image_png_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvam9iNjgyLTI0NS1wLnBuZw.png",
    },
  ];

  
  const issuedTo = localStorage.getItem("currentUser");

  const today = new Date().toISOString().split("T")[0];

  const getMaxReturnDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 15);
    return d.toISOString().split("T")[0];
  };

  const [selectedBook, setSelectedBook] = useState(null);
  const [issueDate, setIssueDate] = useState(today);
  const [returnDate, setReturnDate] = useState(getMaxReturnDate());
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!issuedTo) {
      setError("User not logged in.");
      return;
    }

    if (!selectedBook) {
      setError("Please select a book to issue.");
      return;
    }

    if (issueDate < today) {
      setError("Issue date cannot be less than today.");
      return;
    }

    if (returnDate > getMaxReturnDate()) {
      setError("Return date cannot be more than 15 days.");
      return;
    }

    
    const issuedBooks =
      JSON.parse(localStorage.getItem("issuedBooks")) || [];

    issuedBooks.push({
      id: selectedBook.id,
      name: selectedBook.name,
      author: selectedBook.author,
      serial: selectedBook.serial,
      issuedTo: issuedTo,
      issueDate: issueDate,
      returnDate: returnDate,
      remarks: remarks,
    });

    localStorage.setItem(
      "issuedBooks",
      JSON.stringify(issuedBooks)
    );

    setError("");
    alert(`Book issued successfully to ${issuedTo}`);
  };

  return (
    <div className="bg-white p-8 w-700px rounded shadow">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Issue Book
      </h2>

      <p className="mb-4 font-semibold">
        Issued To:{" "}
        <span className="text-blue-600">{issuedTo}</span>
      </p>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <table className="w-full border mb-6">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Cover</th>
            <th className="border p-2">Book</th>
            <th className="border p-2">Author</th>
            <th className="border p-2">Serial</th>
            <th className="border p-2">Select</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td className="border p-2 text-center">
                <img src={b.image} alt={b.name} className="mx-auto w-10" />
              </td>
              <td className="border p-2">{b.name}</td>
              <td className="border p-2">{b.author}</td>
              <td className="border p-2">{b.serial}</td>
              <td className="border p-2 text-center">
                <input
                  type="radio"
                  name="book"
                  onChange={() => setSelectedBook(b)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

   
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label>Book Name</label>
          <input
            type="text"
            value={selectedBook ? selectedBook.name : ""}
            disabled
            className="w-full border p-2"
          />
        </div>

        <div>
          <label>Author</label>
          <input
            type="text"
            value={selectedBook ? selectedBook.author : ""}
            disabled
            className="w-full border p-2"
          />
        </div>

        <div>
          <label>Issue Date</label>
          <input
            type="date"
            value={issueDate}
            min={today}
            onChange={(e) => setIssueDate(e.target.value)}
            className="w-full border p-2"
          />
        </div>

        <div>
          <label>Return Date</label>
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className="w-full border p-2"
          />
        </div>

        <div>
          <label>Serial Number</label>
          <input
            type="number"
            value={selectedBook ? selectedBook.serial : ""}
            disabled
            className="w-full border p-2"
          />
        </div>

        <div>
          <label>Remarks (Optional)</label>
          <textarea
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            className="w-full border p-2"
          />
        </div>

        <button
          type="submit"
          className="bg-amber-500 text-white px-6 py-2 font-bold"
        >
          Confirm Issue
        </button>
      </form>
    </div>
  );
};

export default IssueBook;

import React, { useState } from "react";

const ReturnBook = () => {
  
  const issuedBook = {
    name: "React Basics",
    author: "Dan Abramov",
    issueDate: "2026-01-01",
    expectedReturnDate: "2026-01-16",
  };

  const today = new Date().toISOString().split("T")[0];

  const [serialNo, setSerialNo] = useState("");
  const [returnDate, setReturnDate] = useState(
    issuedBook.expectedReturnDate
  );
  const [remarks, setRemarks] = useState("");
  const [showFinePage, setShowFinePage] = useState(false);
  const [finePaid, setFinePaid] = useState(false);
  const [error, setError] = useState("");

  
  const calculateFine = () => {
    const rDate = new Date(returnDate);
    const eDate = new Date(issuedBook.expectedReturnDate);

    if (rDate > eDate) {
      const diff = Math.ceil(
        (rDate - eDate) / (1000 * 60 * 60 * 24)
      );
      return diff * 10;
    }
    return 0;
  };

  const fineAmount = calculateFine();

  const handleReturnSubmit = (e) => {
    e.preventDefault();

    if (!serialNo) {
      setError("Serial number is mandatory.");
      return;
    }

    setError("");
    setShowFinePage(true);
  };

  const handleFineSubmit = () => {
    if (fineAmount > 0 && !finePaid) {
      setError("Please confirm fine payment to complete return.");
      return;
    }

    setError("");
    alert("Book returned successfully!");
  };

  return (
    <div className="bg-white p-8 w-600px rounded shadow">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Return Book
      </h2>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {!showFinePage && (
        <form onSubmit={handleReturnSubmit} className="space-y-4">
          <div>
            <label>Book Name</label>
            <input
              type="text"
              value={issuedBook.name}
              disabled
              className="w-full border p-2"
            />
          </div>

          <div>
            <label>Author</label>
            <input
              type="text"
              value={issuedBook.author}
              disabled
              className="w-full border p-2"
            />
          </div>

          <div>
            <label>Serial Number</label>
            <input
              type="text"
              value={serialNo}
              onChange={(e) => setSerialNo(e.target.value)}
              className="w-full border p-2"
            />
          </div>

          <div>
            <label>Issue Date</label>
            <input
              type="date"
              value={issuedBook.issueDate}
              disabled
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

          <button
            type="submit"
            className="bg-amber-500 text-white px-6 py-2 font-bold"
          >
            Confirm Return
          </button>
        </form>
      )}

      
      {showFinePage && (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold">Pay Fine</h3>

          <p>
            <strong>Fine Amount:</strong> ₹{fineAmount}
          </p>

          {fineAmount > 0 && (
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={finePaid}
                onChange={(e) => setFinePaid(e.target.checked)}
              />
              Fine Paid
            </label>
          )}

          <div>
            <label>Remarks (Optional)</label>
            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full border p-2"
            />
          </div>

          <button
            onClick={handleFineSubmit}
            className="bg-green-600 text-white px-6 py-2 font-bold"
          >
            Complete Return
          </button>
        </div>
      )}
    </div>
  );
};

export default ReturnBook;

import React, { useState, useEffect } from "react";

//          Mannual written book data (trial purpose)
const books = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    edition: "1st",
    genre: "Software Engineering",
    rating: 4.2,
    description: "A handbook of agile software craftsmanship.",
    image:
      "https://m.media-amazon.com/images/I/41xShlnTZTL._SX374_BO1,204,203,200_.jpg",
    isAvailable: true,
    isAvailableEbook: true,
    related: [2, 3, 4],
  },
  {
    id: 2,
    title: "Introduction to Algorithms",
    author: "Cormen et al.",
    edition: "3rd",
    genre: "Computer Science",
    rating: 3.5,
    description: "Classic book on algorithms.",
    image:
      "https://m.media-amazon.com/images/I/41w+3x1vFVL._SX396_BO1,204,203,200_.jpg",
    isAvailable: false,
    isAvailableEbook: false,
    related: [1, 3, 4],
  },
  {
    id: 3,
    title: "Introduction to Python",
    author: "a b c",
    edition: "3rd",
    genre: "Computer Science",
    rating: 3.5,
    description: "Classic book on python.",
    image:
      "https://m.media-amazon.com/images/I/41w+3x1vFVL._SX396_BO1,204,203,200_.jpg",
    isAvailable: true,
    isAvailableEbook: false,
    related: [1, 2, 4],
  },
  {
    id: 4,
    title: "Introduction",
    author: "x y z",
    edition: "3rd",
    genre: "Computer Science",
    rating: 3.5,
    description: "Classic book on python.",
    image:
      "https://m.media-amazon.com/images/I/41w+3x1vFVL._SX396_BO1,204,203,200_.jpg",
    isAvailable: false,
    isAvailableEbook: true,
    related: [1, 2, 3],
  },
];

const Book = () => {
  const params = new URLSearchParams(window.location.search);
  const bookId = parseInt(params.get("id")) || 1;
  const [book, setBook] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [wishlistAdded, setWishlistAdded] = useState(false);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(1);

  useEffect(() => {
    const found = books.find((b) => b.id === bookId);
    setBook(found);
  }, [bookId]);

  const renderStars = (rating) => {
    const stars = [];
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= full) {
        stars.push(<i key={i} className="fa-solid fa-star text-yellow-400"></i>);
      } else if (i === full + 1 && half) {
        stars.push(
          <i
            key={i}
            className="fa-solid fa-star-half-stroke text-yellow-400"
          ></i>
        );
      } else {
        stars.push(<i key={i} className="fa-regular fa-star text-yellow-400"></i>);
      }
    }
    return (
      <span className="flex items-center">
        {stars} <span className="ml-2 text-gray-600">{rating.toFixed(1)}</span>
      </span>
    );
  };

  const handleWishlist = () => {
    setWishlistAdded(true);
    alert(`"${book.title}" is added to Wishlist`);
  };

  const submitReview = () => {
    alert(`Review Submitted:\n${reviewText}\nRating: ${reviewRating} ⭐`);
    setReviewText("");
    setReviewRating(1);
  };

  const confirmIssue = () => {
    if (!selectedType) {
      alert("Please select a book type.");
      return;
    }
    alert(`Book "${book.title}" issued successfully as ${selectedType}!`);
    setShowModal(false);
  };

  if (!book) {
    return (
      <h2 className="text-center text-red-600 mt-20">Book not found</h2>
    );
  }

  const today = new Date();
  const returnDate = new Date();
  returnDate.setDate(today.getDate() + 7);

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-center p-6">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-lg p-6">
        {/* Book Header */}
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={book.image}
            alt={book.title}
            className="w-40 h-56 object-cover rounded-lg shadow-md"
          />
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{book.title}</h1>
            <p className="text-gray-600">
              <strong>Author:</strong> {book.author}
            </p>
            <p className="text-gray-600">
              <strong>Edition:</strong> {book.edition}
            </p>
            <p className="text-gray-600">
              <strong>Genre:</strong> {book.genre}
            </p>
          </div>
        </div>

        {/* Rating */}
        <div className="mt-3">
          <strong className="text-gray-600">Rating:</strong>{" "}
          {renderStars(book.rating)}
        </div>

        {/* Description */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold text-gray-800">
            <strong>Description:</strong>
          </h2>
          <p className="text-gray-600 mt-2">{book.description}</p>
        </div>

        {/* Availability & Actions */}
        <div className="mt-6 flex flex-wrap gap-4">
          <span
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              book.isAvailable
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {book.isAvailable ? "Available ✅" : "Unavailable ❌"}
          </span>
          <span
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              book.isAvailableEbook
                ? "bg-blue-100 text-blue-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {book.isAvailableEbook ? "eBook Available" : "No eBook"}
          </span>

          <div>
            <button
              onClick={() => setShowModal(true)}
              className="mr-5 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
            >
              Issue Now
            </button>
            <button
              onClick={handleWishlist}
              className={`px-4 py-2 rounded-lg shadow ${
                wishlistAdded
                  ? "bg-gradient-to-r from-indigo-500 to-indigo-900 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {wishlistAdded ? "In Wishlist" : "Add to Wishlist"}
            </button>
          </div>
        </div>

        {/* Review Section */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-800">Leave a Review</h2>
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Write your review..."
            className="w-full border rounded-lg p-3 mt-2"
          ></textarea>
          <div className="flex items-center gap-2 mt-2">
            <label className="text-gray-600">Rating:</label>
            <select
              value={reviewRating}
              onChange={(e) => setReviewRating(e.target.value)}
              className="border rounded-lg p-2"
            >
              <option value="1">⭐</option>
              <option value="2">⭐⭐</option>
              <option value="3">⭐⭐⭐</option>
              <option value="4">⭐⭐⭐⭐</option>
              <option value="5">⭐⭐⭐⭐⭐</option>
            </select>
          </div>
          <button
            onClick={submitReview}
            className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700"
          >
            Submit Review
          </button>
        </div>

        {/* Related Books */}
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-gray-800">Related Books</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3">
            {book.related.map((rid) => {
              const relatedBook = books.find((b) => b.id === rid);
              return (
                relatedBook && (
                  <div
                    key={rid}
                    onClick={() => (window.location.href = `?id=${relatedBook.id}`)}
                    className="p-3 border rounded-lg shadow hover:shadow-lg cursor-pointer"
                  >
                    <img
                      src={relatedBook.image}
                      alt={relatedBook.title}
                      className="w-full h-40 object-cover rounded-lg mb-2"
                    />
                    <p className="text-sm font-semibold">{relatedBook.title}</p>
                    <div>
                      <p className="text-gray-600">
                        Author: {relatedBook.author}
                      </p>
                      <p className="text-gray-600">
                        Edition: {relatedBook.edition}
                      </p>
                      <p className="text-gray-600">Genre: {relatedBook.genre}</p>
                      <p className="flex items-center text-yellow-400 text-sm">
                        <i className="fa-solid fa-star text-yellow-400"></i>
                        <span className="ml-1 text-lg">{relatedBook.rating}</span>
                      </p>
                    </div>
                  </div>
                )
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-96">
            <h2 className="text-xl font-bold mb-3">Issue Book</h2>
            <p>
              <strong>Book:</strong> {book.title}
            </p>
            <p>
              <strong>Author:</strong> {book.author}
            </p>
            <p>
              <strong>Issue Date:</strong> {today.toLocaleDateString()}
            </p>
            <p>
              <strong>Return Date:</strong> {returnDate.toLocaleDateString()}
            </p>

            {/* Book Type */}
            <fieldset className="mt-4">
              <legend>
                <strong>Book Type:</strong>
              </legend>
              <ul className="space-y-2 mt-2">
                <li>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="type"
                      value="physical"
                      disabled={!book.isAvailable}
                      checked={selectedType === "physical"}
                      onChange={() => setSelectedType("physical")}
                    />
                    <span
                      className={`${
                        !book.isAvailable ? "line-through text-gray-400" : ""
                      }`}
                    >
                      Physical
                    </span>
                  </label>
                </li>
                <li>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="type"
                      value="ebook"
                      disabled={!book.isAvailableEbook}
                      checked={selectedType === "ebook"}
                      onChange={() => setSelectedType("ebook")}
                    />
                    <span
                      className={`${
                        !book.isAvailableEbook ? "line-through text-gray-400" : ""
                      }`}
                    >
                      EBook
                    </span>
                  </label>
                </li>
              </ul>
            </fieldset>

            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={confirmIssue}
                className="px-4 py-2 bg-green-600 text-white rounded-lg"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Book;

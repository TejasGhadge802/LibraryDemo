import { Parallax } from "react-parallax";
import bg2 from "../assets/bg2.jpeg";

const booksA = [
  {
    img: "book1.jpg",
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
  },
  { img: "book1.jpg", title: " to Algorithms", author: "Thomas H. Cormen" },
  { img: "book1.jpg", title: "Introduction to ", author: "Thomas H. Cormen" },
  // ...add more books
];

const booksNA = [
  { img: "book1.jpg", title: "CKCKYG hjvljh", author: "Thomas H. Cormen" },
  { img: "book1.jpg", title: "gcg hjvms", author: "Thomas H. Cormen" },
  { img: "book1.jpg", title: "Iuction to ", author: "Thomas H. Cormen" },
  // ...add more books
];

const BookRow = () => (
  <Parallax
    className="w-[80vw] mx-auto mt-24 p-10 flex justify-center"
    bgImage={bg2}
    strength={300}
    bgImageStyle={{ objectFit: "cover" }}
  >
    <h2 className="text-xl font-bold mb-4 bg-black/40 text-white inline-block px-4 py-2 rounded-lg">
      Top Academic Books
    </h2>
    <div className="flex space-x-4 sm:space-x-6 lg:space-x-8 overflow-x-auto pb-4">
      {booksA.map((book, idx) => (
        <a
          key={idx}
          href="book.html?idNA_ITA"
          className="w-56 min-w-[224px] max-w-[224px] bg-white/20 p-4 rounded-lg shadow hover:scale-105 hover:shadow-lg hover:text-black hover:shadow-yellow-400 transition-transform duration-300 ease-in-out"
        >
          <img
            src={book.img}
            alt={book.title}
            className="w-full h-40 object-cover rounded-md mb-3"
          />
          <h3 className="text-lg font-semibold">{book.title}</h3>
          <p className="text-sm text-gray-300">By {book.author}</p>
          <div
            className="ratingStars flex items-center text-yellow-400 text-sm"
            data-rating="3.4"
          ></div>
        </a>
      ))}
    </div>
    <h2 className="text-xl font-bold mb-4 bg-black/40 text-white inline-block px-4 py-2 rounded-lg">
      Top Non Academic Books
    </h2>
    <div className="flex space-x-4 sm:space-x-6 lg:space-x-8 overflow-x-auto pb-4">
      {booksNA.map((book, idx) => (
        <a
          key={idx}
          href="book.html?idNA_ITA"
          className="w-56 min-w-[224px] max-w-[224px] bg-white/20 p-4 rounded-lg shadow hover:scale-105 hover:shadow-lg hover:text-black hover:shadow-yellow-400 transition-transform duration-300 ease-in-out"
        >
          <img
            src={book.img}
            alt={book.title}
            className="w-full h-40 object-cover rounded-md mb-3"
          />
          <h3 className="text-lg font-semibold">{book.title}</h3>
          <p className="text-sm text-gray-300">By {book.author}</p>
          <div
            className="ratingStars flex items-center text-yellow-400 text-sm"
            data-rating="3.4"
          ></div>
        </a>
      ))}
    </div>
  </Parallax>
);
export default BookRow;

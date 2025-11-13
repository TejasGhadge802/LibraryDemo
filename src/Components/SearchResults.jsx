import { Parallax } from "react-parallax";
import bg3 from "../assets/bg3.jpeg"; // Your background image

export default function SearchResults({ books }) {
  return (
    <Parallax
      bgImage={bg3}
      strength={300}
      bgImageStyle={{ objectFit: "cover" }}
    >
      <section className="w-[80vw] flex justify-between px-5 py-10">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-white">
          {books.length > 0 ? (
            books.map((book, index) => (
              <a
                key={index}
                href="#"
                className="m-1 max-w-[200px] bg-white/20 mb-5 p-3 md:p-4 rounded-lg shadow hover:scale-105 hover:shadow-lg hover:shadow-purple-400 hover:text-black transition-transform duration-300 ease-in-out"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-40 object-cover rounded-md mb-3"
                />
                <h3 className="text-lg font-semibold">{book.title}</h3>
                <p className="text-sm text-gray-300">{book.author}</p>
                <p className="text-xs text-gray-700">{book.category}</p>
                <div className="flex items-center text-yellow-400 text-sm">
                  {"★".repeat(Math.floor(book.rating))}
                  {"☆".repeat(5 - Math.floor(book.rating))}
                  <span className="ml-2">{book.rating}</span>
                </div>
              </a>
            ))
          ) : (
            <p className="text-gray-700">No books found.</p>
          )}
        </div>
      </section>
    </Parallax>
  );
}

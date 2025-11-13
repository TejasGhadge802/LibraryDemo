import { useState } from "react";
import SearchBar from "../Components/SearchBar";
import SearchResults from "../Components/SearchResults";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const booksData = [
  {
    title: "Database Systems",
    category: "Academic",
    author: "Silberschatz",
    rating: 3.6,
    image: "book1.jpg",
  },
  {
    title: "Harry Potter",
    category: "Non Academic",
    author: "J.K. Rowling",
    rating: 5.0,
    image: "book2.jpg",
  },
  {
    title: "Engineering Mechanics",
    category: "Under Graduate",
    author: "R.S. Khurmi",
    rating: 4.2,
    image: "book3.jpg",
  },
  {
    title: "Research Papers in AI",
    category: "Post Graduate",
    author: "Various",
    rating: 4.3,
    image: "book4.jpg",
  },
  {
    title: "Digital Logic Design",
    category: "Academic",
    author: "M. Morris Mano",
    rating: 5.0,
    image: "book5.jpg",
  },
];

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBooks = booksData.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="max-w-4xl mx-auto mt-20">
      <Navbar />
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <SearchResults books={filteredBooks} />
      <Footer />
    </main>
  );
}

export default function SearchBar({ searchTerm, setSearchTerm, selectedCategory, setSelectedCategory }) {
  const categories = ["All", "Academic", "Non Academic", "Under Graduate", "Post Graduate"];

  return (
    <section className="p-6">
      <div className="flex gap-3">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by book name, author, or semester..."
          className="flex-1 px-4 py-2 border-b-4 border-purple-500 rounded-xl focus:outline-none"
        />
        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg">Search</button>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mt-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`filter-btn px-4 py-2 rounded-full ${
              selectedCategory === cat
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  );
}
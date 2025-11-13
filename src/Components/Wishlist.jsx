import { useEffect, useState } from "react";

export default function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    // later fetch from API
    setWishlistItems([]);
  }, []);

  return (
    <section
      id="wishlistContainer"
      className="w-[90%] lg:w-[70%] h-[200px] text-white text-[1.2rem] rounded-[12px] 
      my-[30px] mx-auto bg-[#D9DADD] flex flex-col"
    >
      {/* Header */}
      <div className="bg-gray-900 text-white opacity-80 w-full rounded-tr-[12px] rounded-tl-[12px] text-left p-2">
        Wishlist
      </div>

      {/* Content */}
      <div
        id="wishlistContent"
        className="flex flex-col w-full max-h-60 overflow-y-auto rounded-br-[12px] rounded-bl-[12px]"
      >
        {wishlistItems.length === 0 ? (
          <div className="flex justify-center items-center">
            <p className="italic text-[#8948E8] mt-[50px] p-4">
              <a href="/">"Looks like your shelf is empty 📚. Time to fill it!"</a>
            </p>
          </div>
        ) : (
          wishlistItems.map((book, i) => (
            <div
              key={i}
              className="p-2 shadow-sm w-full border-b cursor-pointer"
            >
              <a
                href="#"
                className="text-[#8948E8] hover:underline block"
              >
                {book}
              </a>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
import { useState } from "react";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";
import Profile from "../Components/Profile";
import Wishlist from "../Components/Wishlist";
import Notifications from "../Components/Notifications";
import Try from "../Components/Try";

export default function MePage() {
  const [isOpen, setIsOpen] = useState(false); // 👈 shared state

  return (
    <main className="mt-20">
      <Navbar />
      <Profile setIsOpen={setIsOpen} /> {/* 👈 pass setter as prop */}
      <Wishlist />
      <Notifications isOpen={isOpen} setIsOpen={setIsOpen} /> {/* 👈 pass both */}
      <Try />
      <Footer />
    </main>
  );
}

import Hero from "../Components/Hero";
import BookRow from "../Components/BookRow";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";      

const Home = () => (
  <main className="mt-20">
    <Navbar />  
    <div className="parallax" style={{ backgroundImage: "url('/bg.jpeg')" }}>
      <Hero />
    </div>
    <div className="parallax" style={{ backgroundImage: "url('src\assets\bg.jpeg')" }}>
      <BookRow />
    </div>
    <Footer />
  </main>
);

export default Home;
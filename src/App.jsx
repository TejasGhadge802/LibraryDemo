import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './Pages/Home';
import Search from './Pages/Search';
import AboutUS from './Pages/AboutUS';
import Me from './Pages/Me';
import Book from './Pages/Book';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/book" element={<Book />} />
        <Route path="/me" element={<Me />} />
      </Routes>
    </Router>
  );
}

export default App;




// import './App.css';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import Home from './Pages/Home';
// import Search from './Pages/Search';
// import AboutUS from './Pages/AboutUS';
// import Me from './Pages/Me';
// // import Book from './Pages/Book';

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/search" element={<Search />} />
//         <Route path="/about" element={<AboutUS />} />
//         <Route path="/me" element={<Me />} />
//         {/* <Route path="/book/:id" element={<Book />} />  */}
//       </Routes>
//     </Router>
//   );
// }

// export default App;

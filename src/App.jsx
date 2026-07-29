import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import About from "./pages/About";
import Quotes from "./pages/Quotes";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/tasks" element={<Tasks />} />

        <Route path="/about" element={<About />} />

        <Route path="/quotes" element={<Quotes />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
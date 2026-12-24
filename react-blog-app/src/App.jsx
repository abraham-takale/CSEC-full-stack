import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<h1>Posts</h1>} />
          <Route path="/posts/:id" element={<h1>Post detail</h1>} />
          <Route path="/new" element={<h1>New post</h1>} />
          <Route path="/about" element={<h1>About</h1>} />
          <Route path="*" element={<h1>404 - Page not found</h1>} />
        </Routes>
      </main>
    </>
  );
}

export default App;

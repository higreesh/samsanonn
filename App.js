import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>📚 Welcome to Online Book Store</h1>
      <nav>
        <Link to="/books">Books</Link> |{" "}
        <Link to="/authors">Authors</Link> |{" "}
        <Link to="/about">About</Link>
      </nav>
    </div>
  );
}

function Books() {
  return (
    <div>
      <h2>Books Collection</h2>
      <ul>
        <li><Link to="/books/atomic-habits">Atomic Habits</Link></li>
        <li><Link to="/books/the-alchemist">The Alchemist</Link></li>
        <li><Link to="/books/rich-dad-poor-dad">Rich Dad Poor Dad</Link></li>
        <li><Link to="/books/ikigai">Ikigai</Link></li>
        <li><Link to="/books/deep-work">Deep Work</Link></li>
        <li><Link to="/books/think-and-grow-rich">Think and Grow Rich</Link></li>
      </ul>
      <Link to="/">🏠 Back Home</Link>
    </div>
  );
}

// Individual Book Pages
function AtomicHabits() {
  return (
    <div>
      <h2>Atomic Habits</h2>
      <p><b>Author:</b> James Clear</p>
      <p><b>Genre:</b> Self-help</p>
      <p><b>Description:</b> A practical guide to building good habits and breaking bad ones.</p>
      <Link to="/books">⬅ Back to Books</Link> |{" "}
      <Link to="/books/the-alchemist">Next ➡</Link>
    </div>
  );
}

function TheAlchemist() {
  return (
    <div>
      <h2>The Alchemist</h2>
      <p><b>Author:</b> Paulo Coelho</p>
      <p><b>Genre:</b> Fiction</p>
      <p><b>Description:</b> A story about following your dreams and destiny.</p>
      <Link to="/books/atomic-habits">⬅ Previous</Link> |{" "}
      <Link to="/books/rich-dad-poor-dad">Next ➡</Link>
    </div>
  );
}

function RichDadPoorDad() {
  return (
    <div>
      <h2>Rich Dad Poor Dad</h2>
      <p><b>Author:</b> Robert Kiyosaki</p>
      <p><b>Genre:</b> Finance</p>
      <p><b>Description:</b> Lessons on financial independence and wealth building.</p>
      <Link to="/books/the-alchemist">⬅ Previous</Link> |{" "}
      <Link to="/books/ikigai">Next ➡</Link>
    </div>
  );
}

function Ikigai() {
  return (
    <div>
      <h2>Ikigai</h2>
      <p><b>Author:</b> Hector Garcia & Francesc Miralles</p>
      <p><b>Genre:</b> Self-help</p>
      <p><b>Description:</b> The Japanese secret to a long and happy life.</p>
      <Link to="/books/rich-dad-poor-dad">⬅ Previous</Link> |{" "}
      <Link to="/books/deep-work">Next ➡</Link>
    </div>
  );
}

function DeepWork() {
  return (
    <div>
      <h2>Deep Work</h2>
      <p><b>Author:</b> Cal Newport</p>
      <p><b>Genre:</b> Productivity</p>
      <p><b>Description:</b> Rules for focused success in a distracted world.</p>
      <Link to="/books/ikigai">⬅ Previous</Link> |{" "}
      <Link to="/books/think-and-grow-rich">Next ➡</Link>
    </div>
  );
}

function ThinkAndGrowRich() {
  return (
    <div>
      <h2>Think and Grow Rich</h2>
      <p><b>Author:</b> Napoleon Hill</p>
      <p><b>Genre:</b> Success/Finance</p>
      <p><b>Description:</b> Classic book on success principles and mindset.</p>
      <Link to="/books/deep-work">⬅ Previous</Link> |{" "}
      <Link to="/books">📚 Back to Books</Link>
    </div>
  );
}

// Authors
function Authors() {
  return (
    <div>
      <h2>Authors</h2>
      <ul>
        <li><Link to="/authors/james-clear">James Clear</Link></li>
        <li><Link to="/authors/coelho">Paulo Coelho</Link></li>
      </ul>
      <Link to="/">🏠 Back Home</Link>
    </div>
  );
}

function AuthorClear() {
  return (
    <div>
      <h2>James Clear</h2>
      <p><b>Country:</b> USA</p>
      <p><b>Famous Books:</b> Atomic Habits</p>
      <p><b>Biography:</b> James Clear is a writer and speaker focused on habits and decision-making.</p>
      <Link to="/authors">⬅ Back to Authors</Link>
    </div>
  );
}

function AuthorCoelho() {
  return (
    <div>
      <h2>Paulo Coelho</h2>
      <p><b>Country:</b> Brazil</p>
      <p><b>Famous Books:</b> The Alchemist, Brida</p>
      <p><b>Biography:</b> Paulo Coelho is a Brazilian novelist best known for The Alchemist.</p>
      <Link to="/authors">⬅ Back to Authors</Link>
    </div>
  );
}

// About
function About() {
  return (
    <div>
      <h2>About Our Bookstore</h2>
      <p>This is a simple online bookstore built with React Router DOM.</p>
      <Link to="/">🏠 Back Home</Link> |{" "}
      <Link to="/books">📚 Go to Books</Link>
    </div>
  );
}

// 404
function NotFound() {
  return (
    <div>
      <h2>404 - Page Not Found</h2>
      <Link to="/">Return Home</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/books/atomic-habits" element={<AtomicHabits />} />
        <Route path="/books/the-alchemist" element={<TheAlchemist />} />
        <Route path="/books/rich-dad-poor-dad" element={<RichDadPoorDad />} />
        <Route path="/books/ikigai" element={<Ikigai />} />
        <Route path="/books/deep-work" element={<DeepWork />} />
        <Route path="/books/think-and-grow-rich" element={<ThinkAndGrowRich />} />
        <Route path="/authors" element={<Authors />} />
        <Route path="/authors/james-clear" element={<AuthorClear />} />
        <Route path="/authors/coelho" element={<AuthorCoelho />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

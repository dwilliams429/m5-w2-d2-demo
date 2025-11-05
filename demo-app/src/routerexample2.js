import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Outlet,
  useParams
} from "react-router-dom";

export default function App() {
  return (
    <Router>
      <div>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/topics">Topics</Link>
          </li>
        </ul>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          {/* Nested routes under /topics */}
          <Route path="/topics" element={<Topics />}>
            {/* shown at /topics */}
            <Route index element={<Info />} />
            {/* e.g., /topics/cats */}
            <Route path=":topicId" element={<Topic />} />
          </Route>

          {/* Optional 404
          <Route path="*" element={<NotFound />} />
          */}
        </Routes>
      </div>
    </Router>
  );
}

/* Child Components */

function Home() {
  return (
    <div>
      <h2>Home</h2>
      <p>This is Home</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2>About</h2>
      <p>This is About</p>
    </div>
  );
}

function Topics() {
  return (
    <div>
      <h2>Topics</h2>

      <ul>
        <li>
          <Link to="cats">Cats</Link>
        </li>
        <li>
          <Link to="dogs">Dogs</Link>
        </li>
      </ul>

      {/* Render child routes here */}
      <Outlet />
    </div>
  );
}

function Topic() {
  const { topicId } = useParams(); // must match ":topicId"
  return <h3>Requested Topic ID: {topicId}</h3>;
}

function Info() {
  return <p>Please choose a topic.</p>;
}


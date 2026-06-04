import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Stateprops from "./components/Stateprops";
import LiftingState from "./components/LifitingState";
import ReRender from "./components/ReRender";

function App() {
  const [show, setShow] = useState(true);
  return (
    <Router>
      <div>
        {/* Navigation is now safely inside BrowserRouter */}
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/state-props">State vs Props</Link>
            </li>
            <li>
              <Link to="/lifting-state">Lifting State</Link>
            </li>
            <li>
              <Link to="/re-render">Re Render</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/state-props" element={<Stateprops />} />
          <Route path="/lifting-state" element={<LiftingState />} />
          <Route path="/re-render" element={<ReRender />} />
        </Routes>
      </div>
    </Router>
  );
}

function Home({isVisible}) {
  return (
    <div>
      <h1>React Interview Classes</h1>
      <p>Covering all the Interview related topics in React.js</p>
    </div>
  );
}

export default App;

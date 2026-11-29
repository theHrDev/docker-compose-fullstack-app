
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import CreateEvent from "../pages/CreateEvent";
import EventDetails from "../pages/EventDetails";
import Home from "../pages/Home";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/create">Create Event</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateEvent />} />
        <Route path="/event/:id" element={<EventDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
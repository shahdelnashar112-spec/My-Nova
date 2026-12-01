import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Welcome from "./pages/welcome.jsx";
import Login from "./pages/login.jsx";
import LoginError from "./pages/loginError.jsx";
import Pending from "./pages/pending.jsx";
import Register from "./pages/Register.jsx";
import BusinessInfo from "./pages/BusinessInfo.jsx";
import Review from "./pages/Review.jsx";
import Success from "./pages/Success.jsx";
import "./App.css";

function App() {
  return (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login-error" element={<LoginError />} />
        <Route path="/pending" element={<Pending />} />
        <Route path="/business-info" element={<BusinessInfo />} />
        <Route path="/review" element={<Review />} />
        <Route path="/success" element={<Success />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
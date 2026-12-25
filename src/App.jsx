import { BrowserRouter, NavLink, Outlet, Route, Routes } from "react-router";
import "./App.css";
import FormHook from "./Component/FormHook";
import JobForm from "./Component/JobForm";
import Portfolio from "./portfolio/Portfolio";

// The tabs shown above the two practice forms
function FormLayout() {
  return (
    <>
      <nav className="tabs">
        <NavLink to="/form-hook">Form Hook</NavLink>
        <NavLink to="/job-form">Job Form</NavLink>
      </nav>
      <Outlet />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route element={<FormLayout />}>
          <Route path="/form-hook" element={<FormHook />} />
          <Route path="/job-form" element={<JobForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

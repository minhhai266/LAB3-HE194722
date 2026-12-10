import "./App.css";
import Header from "./components/Narbar";
import Student from "./pages/Students";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import StudentDetail from "./pages/StudentDetail";
import studentList from "./datas/student";
function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/students"
            element={<Student students={studentList} />}
          />
          <Route
            path="/student/:id"
            element={<StudentDetail students={studentList} />}
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;

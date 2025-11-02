import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import UploadLecture from "./pages/UploadLecture";
import Notes from "./pages/Notes";
import MyLectures from "./pages/MyLectures";
import QuizPage from "./pages/QuizPage";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<UploadLecture />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/my-lectures" element={<MyLectures />} />
        <Route path="/lecture/:id/quiz" element={<QuizPage />} />

      </Routes>
    </Router>
  );
}

export default App;

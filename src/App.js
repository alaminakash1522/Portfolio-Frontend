import './App.css';
import Home from './components/Home';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AddMember from './components/backend/AddMember';
import AddProject from './components/backend/AddProject';
import EditMember from './components/backend/EditMember';
import EditProject from './components/backend/EditProject';
import Email from './components/backend/Email';
import Inbox from './components/backend/Inbox';
import Login from './components/backend/Login';
import Navbar from './components/backend/Navbar';
import Projects from './components/backend/Projects';
import TeamMember from './components/backend/TeamMember';
import ProjectState from './context/ProjectState';
import UserState from './context/UserState';
function App() {
  const isAuthenticated = !!localStorage.getItem('token');
  return (
    <>
    <UserState>
      <ProjectState>
    <Router>
    {/* {isAuthenticated?<Navbar />:""} */}
      <Routes>
        {isAuthenticated ? (
          <>
        <Route path="/" element={<Home />} />
        <Route path="/admin-panel/" element={<TeamMember />} />
        <Route path="/admin-panel/addMember" element={<AddMember />} />
        <Route path="/admin-panel/inbox" element={<Inbox />} />
        <Route path="/admin-panel/email/:id" element={<Email />} />
        <Route path="/admin-panel/projects" element={<Projects />} />
        <Route path="/admin-panel/edit-member/:name" element={<EditMember />} />
        <Route path="/admin-panel/edit-project/:projectId" element={<EditProject />} />
        <Route path="/admin-panel/add-project" element={<AddProject />} />
        <Route path="/admin-panel/login" element={<Login/>} />
        </>
        ):(
          <>
          <Route path='/admin-panel/login' element={<Login />} />
          {/* <Route path="*" element={<Navigate to="/login" />} /> */}
          </>
        )}
      </Routes>
        
    </Router>
    </ProjectState>
    </UserState>
</>
  );
}

export default App;

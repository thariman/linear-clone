import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import IssueList from './components/IssueList';
import IssueDetail from './components/IssueDetail';
import './App.css';

export default function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<IssueList />} />
          <Route path="/issue/:id" element={<IssueDetail />} />
        </Routes>
      </main>
    </div>
  );
}

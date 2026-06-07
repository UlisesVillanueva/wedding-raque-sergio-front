import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Invitation from './components/Invitation';
import GuestManager from './components/GuestManager';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Invitation />} />
        <Route path="/admin" element={<GuestManager />} />
      </Routes>
    </Router>
  );
}

export default App;

import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import UploadPage from './pages/UploadPage';
import CapsulesPage from './pages/CapsulesPage';
import CapsuleDetailPage from './pages/CapsuleDetailPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="container">
          <NavLink to="/" className="logo">
            🧊 Capsule<span>Forge</span>
          </NavLink>
          <nav className="nav-links">
            <NavLink to="/" end>Convert</NavLink>
            <NavLink to="/capsules">Capsules</NavLink>
            <NavLink to="/settings">Settings</NavLink>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<UploadPage />} />
        <Route path="/capsules" element={<CapsulesPage />} />
        <Route path="/capsules/:id" element={<CapsuleDetailPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

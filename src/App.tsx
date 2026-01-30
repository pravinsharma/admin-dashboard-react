import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DashboardPage } from './pages/DashboardPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="users" element={<div className="p-8">Users Page (Placeholder)</div>} />
          <Route path="analytics" element={<div className="p-8">Analytics Page (Placeholder)</div>} />
          <Route path="messages" element={<div className="p-8">Messages Page (Placeholder)</div>} />
          <Route path="notifications" element={<div className="p-8">Notifications Page (Placeholder)</div>} />
          <Route path="settings" element={<div className="p-8">Settings Page (Placeholder)</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DashboardPage } from './pages/DashboardPage';
import { AccountPage } from './pages/AccountPage';
import { OrganizationPage } from './pages/OrganizationPage';
import { UserPage } from './pages/UserPage';
import { StorePage } from './pages/StorePage';
import { DevicePage } from './pages/DevicePage';
import { RoomPage } from './pages/RoomPage';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="account" element={<AccountPage />} />
            <Route path="organization" element={<OrganizationPage />} />
            <Route path="user" element={<UserPage />} />
            <Route path="store" element={<StorePage />} />
            <Route path="device" element={<DevicePage />} />
            <Route path="room" element={<RoomPage />} />
            <Route path="store-device" element={<DevicePage />} /> {/* Reusing DevicePage for Store Device as example */}
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;

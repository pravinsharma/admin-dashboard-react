import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'users',
        element: <div className="p-4">Users Page (Coming Soon)</div>,
      },
      {
        path: 'products',
        element: <div className="p-4">Products Page (Coming Soon)</div>,
      },
      {
        path: 'settings',
        element: <div className="p-4">Settings Page (Coming Soon)</div>,
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}

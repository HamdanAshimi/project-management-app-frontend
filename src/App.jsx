import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AccountSettings from "./pages/AccountSettings.jsx";
import NotFound from "./pages/NotFound.jsx";

import DashboardLayout from "./layouts/DashboardLayout.jsx";

import ProtectedRoute from "./components/auth/ProtectedRoute.jsx";
import NewProject from "./components/projects/NewProject.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "new-project",
        element: <NewProject />,
      },
      {
        path: "projects/:projectId",
        element: <Dashboard />,
      },
      {
        path: "settings",
        element: <AccountSettings />,
      },
    ],
  },

  // 404 Page
  {
    path: "*",
    element: <NotFound />,
  },
]);

function App() {
  return (
    <>
      <Toaster />
      <RouterProvider router={router} />
    </>
  );
}

export default App;

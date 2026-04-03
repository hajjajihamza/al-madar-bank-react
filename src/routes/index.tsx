import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";

import { AuthGuard } from "@/components/auth-guard";
import { GuestGuard } from "@/components/guest-guard";

// Lazy loading components
const Login = lazy(() => import("@/pages/auth/login"));
const Register = lazy(() => import("@/pages/auth/register"));
const Profile = lazy(() => import("@/pages/profile"));
const EditProfile = lazy(() => import("@/pages/profile/edit-profile"));
const EditPassword = lazy(() => import("@/pages/profile/edit-password"));
const NotFound = lazy(() => import("@/pages/errors/not-found"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/profile" replace />,
  },
  {
    path: "/login",
    element: (
      <GuestGuard>
        <Login />
      </GuestGuard>
    ),
  },
  {
    path: "/register",
    element: (
      <GuestGuard>
        <Register />
      </GuestGuard>
    ),
  },
  {
    path: "/profile",
    element: (
      <AuthGuard>
        <Profile />
      </AuthGuard>
    ),
  },
  {
    path: "/profile/edit",
    element: (
      <AuthGuard>
        <EditProfile />
      </AuthGuard>
    ),
  },
  {
    path: "/profile/edit-password",
    element: (
      <AuthGuard>
        <EditPassword />
      </AuthGuard>
    ),
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

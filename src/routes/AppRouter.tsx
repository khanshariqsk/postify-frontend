import {
  createBrowserRouter,
  RouterProvider,
  type RouteObject,
} from "react-router-dom";
import { lazy } from "react";
import { RouteErrorBoundary } from "@/components/RouteErrorBoundary";
import { Suspense } from "react";
import Layout from "@/components/Layout";
import LoadingSpinner from "@/components/LoadingSpinner";
import { ProtectedRoute } from "./ProtectedRoute";

const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const SignupPage = lazy(() => import("@/pages/SignupPage"));

export const LazyRoute = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>
);

export function AppRouter() {
  // Route configuration

  const isAuthenticated = false;
  const routes: RouteObject[] = [
    {
      path: "/",
      element: (
        <ProtectedRoute isAllowed={isAuthenticated}>
          <Layout />
        </ProtectedRoute>
      ),
      errorElement: <RouteErrorBoundary />,
      children: [
        // {
        //   index: true,
        //   element: (
        //     <LazyRoute>
        //       <DashboardPage />
        //     </LazyRoute>
        //   ),
        // },
      ],
    },

    // ===== Public Auth Routes =====
    {
      path: "/login",
      element: (
        <LazyRoute>
          <LoginPage />
        </LazyRoute>
      ),
      errorElement: <RouteErrorBoundary />,
    },
    {
      path: "/signup",
      element: (
        <LazyRoute>
          <SignupPage />
        </LazyRoute>
      ),
      errorElement: <RouteErrorBoundary />,
    },

    // ===== 404 Fallback =====
    {
      path: "*",
      element: (
        <LazyRoute>
          <NotFoundPage />
        </LazyRoute>
      ),
      errorElement: <RouteErrorBoundary />,
    },
  ];

  const router = createBrowserRouter(routes);

  return <RouterProvider router={router} />;
}

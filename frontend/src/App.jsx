import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import Sidebar from "./components/Sidebar";

/* Lazy loading = faster initial load */
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Courses = lazy(() => import("./pages/Courses"));
const Students = lazy(() => import("./pages/Students"));
const Enroll = lazy(() => import("./pages/Enroll"));

/* Reusable layout */
function MainLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-900">
      <Sidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="courses" element={<Courses />} />
            <Route path="students" element={<Students />} />
            <Route path="enroll" element={<Enroll />} />

            {/* Fallback route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<MainLayout />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

/* -----------------------
   SUPPORT COMPONENTS
------------------------ */

function Loading() {
  return (
    <div className="flex items-center justify-center h-full text-lg font-medium">
      Loading...
    </div>
  );
}

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-3xl font-bold">404</h1>
      <p className="opacity-70">Page not found</p>
    </div>
  );
}

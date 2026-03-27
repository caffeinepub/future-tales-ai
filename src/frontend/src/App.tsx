import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { SpaceBg } from "./components/SpaceBg";
import { AboutPage } from "./pages/About";
import { ClassroomPage } from "./pages/Classroom";
import { ContactPage } from "./pages/Contact";
import { CourseDetailPage } from "./pages/CourseDetail";
import { CoursesPage } from "./pages/Courses";
import { DashboardPage } from "./pages/Dashboard";
import { GamificationPage } from "./pages/Gamification";
import { LandingPage } from "./pages/Landing";
import { LessonsPage } from "./pages/Lessons";
import { LoginPage } from "./pages/Login";
import { PrivacyPage } from "./pages/Privacy";
import { SettingsPage } from "./pages/Settings";
import { SignUpPage } from "./pages/SignUp";

// Root layout
const rootRoute = createRootRoute({
  component: () => (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SpaceBg />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Navbar />
        <main style={{ flex: 1 }}>
          <Outlet />
        </main>
        <Footer />
      </div>
      <Toaster theme="dark" position="top-right" />
    </div>
  ),
});

// Routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});
const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signup",
  component: SignUpPage,
});
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: DashboardPage,
});
const coursesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/courses",
  component: CoursesPage,
});
const courseDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/course/$id",
  component: CourseDetailPage,
});
const classroomRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/classroom",
  component: ClassroomPage,
});
const lessonsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/lessons",
  component: LessonsPage,
});
const gamificationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gamification",
  component: GamificationPage,
});
const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: SettingsPage,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/privacy",
  component: PrivacyPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  signupRoute,
  dashboardRoute,
  coursesRoute,
  courseDetailRoute,
  classroomRoute,
  lessonsRoute,
  gamificationRoute,
  settingsRoute,
  aboutRoute,
  contactRoute,
  privacyRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}

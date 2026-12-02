import { lazy } from "react";
import PublicOnlyRoute from "./loaders/utils/PublicOnlyRoute";
import { preloadImages } from "../../shared/utils/helpers";

// Image Imports
import workflowCard from "../../assets/images/ui/WorkflowCard.webp";
import treeBark from "../../assets/images/ui/TreeBark.webp";
import scrapPaper from "../../assets/images/ui/ScrapPaper.webp";
import explorerSignup from "../../assets/videos/explorerSignup.webp";
import explorations from "../../assets/videos/explorations.webp";
import heroStill from "../../assets/images/ui/PRHeroStill.webp";

// Lazy Imported Components
// const HomePage = lazy(() => import("@/features/landing/home/page/HomePage"));
// const Workflow = lazy(
//   () => import("@/features/landing/workflow/page/Workflow"),
// );
// const About = lazy(() => import("@/features/landing/about/page/About"));
// const Resources = lazy(
//   () => import("@/features/landing/resources/page/Resources"),
// );
const Login = lazy(() => import("@/features/auth/pages/Login"));
const ExplorerSignup = lazy(
  () => import("@/features/auth/pages/ExplorerSignup"),
);
const AmbassadorSignup = lazy(
  () => import("@/features/auth/pages/AmbassadorSignup"),
);
const ForgotPassword = lazy(
  () => import("@/features/auth/pages/ForgotPassword"),
);
const ResetPassword = lazy(() => import("@/features/auth/pages/ResetPassword"));
const Unauthorized = lazy(() => import("@/errors/Unauthorized"));

// For preloading initial images for static pages

const homeImages = [heroStill];
const workflowImages = [workflowCard, explorerSignup, explorations];
const aboutImages = [treeBark];
const resourcesImages = [scrapPaper];

// Public Route Definitons
const PublicRoutes = [
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        index: true,
        lazy: async () => {
          const [{ default: Component }] = await Promise.all([
            import("@/features/landing/home/page/HomePage"),
            preloadImages(homeImages),
          ]);
          return { Component };
        },
      },
      {
        path: "how-it-works",
        lazy: async () => {
          const [{ default: Component }] = await Promise.all([
            import("@/features/landing/workflow/page/Workflow"),
            preloadImages(workflowImages),
          ]);
          return { Component };
        },
      },
      {
        path: "about",
        lazy: async () => {
          const [{ default: Component }] = await Promise.all([
            import("@/features/landing/about/page/About"),
            preloadImages(aboutImages),
          ]);
          return { Component };
        },
      },
      {
        path: "resources",
        lazy: async () => {
          const [{ default: Component }] = await Promise.all([
            import("@/features/landing/resources/page/Resources"),
            preloadImages(resourcesImages),
          ]);
          return { Component };
        },
      },
      { path: "login", element: <Login /> },
      { path: "signup/explorer", element: <ExplorerSignup /> },
      { path: "signup/ambassador", element: <AmbassadorSignup /> },
    ],
  },
  { path: "forgot-password", element: <ForgotPassword /> },
  { path: "reset-password/:token", element: <ResetPassword /> },
  { path: "unauthorized", element: <Unauthorized /> },
];

export default PublicRoutes;

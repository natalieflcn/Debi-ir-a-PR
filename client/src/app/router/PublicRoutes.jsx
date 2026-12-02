import { lazy } from "react";
import PublicOnlyRoute from "./loaders/utils/PublicOnlyRoute";
import { preloadImages } from "../../shared/utils/helpers";

// Image Imports
import workflowCard from "../../assets/images/ui/WorkflowCard.webp";
import { aboutThemeImages } from "../../styles/themes/aboutTheme";
import { resourcesThemeImages } from "../../styles/themes/resourcesTheme";
import explorerWorkflowSignup from "../../assets/videos/explorerSignup.webp";
import explorations from "../../assets/videos/explorations.webp";
import heroStill from "../../assets/images/ui/PRHeroStill.webp";
import ambassadorSignup from "../../assets/images/about/ambassadorSignup.webp";
import login from "../../assets/images/about/login.webp";
import explorerSignup from "../../assets/images/about/explorerSignup.webp";

// Lazy Imported Components
const ForgotPassword = lazy(
  () => import("@/features/auth/pages/ForgotPassword"),
);
const ResetPassword = lazy(() => import("@/features/auth/pages/ResetPassword"));
const Unauthorized = lazy(() => import("@/errors/Unauthorized"));

// For preloading initial images for static pages

const homeImages = [heroStill];
const workflowImages = [workflowCard, explorerWorkflowSignup, explorations];
const aboutImages = [...aboutThemeImages];
const resourcesImages = [...resourcesThemeImages];
const loginImages = [login];
const explorerSignupImages = [explorerSignup];
const ambassadorSignupImages = [ambassadorSignup];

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
      {
        path: "login",
        lazy: async () => {
          const [{ default: Component }] = await Promise.all([
            import("@/features/auth/pages/Login"),
            preloadImages(loginImages),
          ]);
          return { Component };
        },
      },
      {
        path: "signup/explorer",
        lazy: async () => {
          const [{ default: Component }] = await Promise.all([
            import("@/features/auth/pages/ExplorerSignup"),
            preloadImages(explorerSignupImages),
          ]);
          return { Component };
        },
      },
      {
        path: "signup/ambassador",
        lazy: async () => {
          const [{ default: Component }] = await Promise.all([
            import("@/features/auth/pages/AmbassadorSignup"),
            preloadImages(ambassadorSignupImages),
          ]);
          return { Component };
        },
      },
    ],
  },
  { path: "forgot-password", element: <ForgotPassword /> },
  { path: "reset-password/:token", element: <ResetPassword /> },
  { path: "unauthorized", element: <Unauthorized /> },
];

export default PublicRoutes;

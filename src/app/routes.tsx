import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { ProfileForm } from "./pages/ProfileForm";
import { Recommendations } from "./pages/Recommendations";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/profile",
    Component: ProfileForm,
  },
  {
    path: "/recommendations",
    Component: Recommendations,
  },
]);

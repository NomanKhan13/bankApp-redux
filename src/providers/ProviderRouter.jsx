import Dashboard from "@/pages/Dashboard";
import TemporaryPractice from "@/pages/TemporaryPractice";
import { createBrowserRouter, RouterProvider } from "react-router";

const ProviderRouter = ({ children }) => {
  const router = createBrowserRouter([
    {
      path: "/",
      Component: Dashboard,
    },
    {
      path: "/temp",
      Component: TemporaryPractice,
    },
  ]);

  return <RouterProvider router={router}>{children}</RouterProvider>;
};

export default ProviderRouter;

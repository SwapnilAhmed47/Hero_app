import { createBrowserRouter } from "react-router";
import Root from "../../Root/Root";
import Error from "../Pages/Error";
import Home from "../Pages/Home";

import Apps from "../Pages/Apps";
import AppDetails from "../Pages/AppDetails";
import ErrorApp from "../Pages/ErrorApp";
import Installation from "../Pages/Installation";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    hydrateFallbackElement: "Loading...",
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/all-apps",
        Component: Apps,
      },
      {
        path: "/installed",
        Component:Installation

      },
      {
        path: "/appDetails/:id",
        Component: AppDetails,
        errorElement: <ErrorApp />,
      },
      {
        path: "/appDetails/*",
        errorElement: <ErrorApp></ErrorApp>,
      },
      {
        path: "*",
        Component: Error,
      },
    ],
  },
]);

export default router;

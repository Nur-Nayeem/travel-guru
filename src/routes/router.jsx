import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    children: [
      {
        index: true,
        element: <h1>Home</h1>,
      },
      {
        path: "/booking",
        element: <h2>Booking</h2>,
      },
    ],
  },
]);

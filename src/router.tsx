import { createBrowserRouter } from "react-router-dom";
import App from "./App.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <div>oh yeah</div>,
    errorElement: <div>oh no</div>,
    children: [
      { index: true, element: <App /> },
      {
        path: "itinerary",
        element: <App />,
      },
    ],
  },
]);

export default router;

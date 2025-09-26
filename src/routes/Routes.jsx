import Home from "../pages/Home";
import AddDetails from "../pages/AddDetails";
import { createBrowserRouter } from "react-router-dom";

const Routes = createBrowserRouter([
  {
    path: "/addDetails",
    element: <AddDetails />,
  },
  {
    path: "/",
    element: <Home />,
  },
]);

export default Routes;
import { createBrowserRouter, RouterProvider } from "react-router";
import "./App.css";
import Navbar from "./component/Navbar";
import Home from "./component/Home";
import Paste from "./component/Paste";
import ViewPaste from "./component/ViewPaste";
import { ToastContainer } from "react-toastify";
import { Toaster } from "react-hot-toast";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <div>
          <Navbar />
          <Home />
        </div>
      ),
    },
    {
      path: "/pastes",
      element: (
        <div>
          <Navbar />
          <Paste />
        </div>
      ),
    },
    {
      path: "/pastes/:id",
      element: (
        <div>
          <Navbar />
          <ViewPaste />
        </div>
      ),
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
}

export default App;

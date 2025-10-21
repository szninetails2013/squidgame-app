import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import SquidGameLanding from "./SquidGameLanding";
import RockPaperScissors from "./RockPaperScissors";
import "./index.css";
import ToungeTwister from "./ToungeTwister";
import WhoWeAre from "./WhoWeAre";
import Congratulations from "./Congratulations";
import BackgroundMusic from "./BackgroundMusic";

const router = createBrowserRouter([
  { path: "/", element: <SquidGameLanding /> },
  { path: "/rock-paper-scissors", element: <RockPaperScissors /> },
  { path: "/tounge-twister", element: <ToungeTwister /> },
  { path: "/who-we-are", element: <WhoWeAre /> },
  { path: "/congratulations", element: <Congratulations /> },
  
]);

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element not found");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <BackgroundMusic/>
    <RouterProvider router={router} />
  </React.StrictMode>
);



import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(document.getElementById("root")).render(
<>
    <App />
    <ToastContainer
  position="top-center"
  theme="dark"
  autoClose={1000}
  hideProgressBar={true}
  newestOnTop={true}
  closeOnClick
  pauseOnHover={false}
  draggable={false}
/>
</>
);
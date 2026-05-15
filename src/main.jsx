import React from "react"
import ReactDOM from "react-dom/client"

import App from "./App"

import "./index.css"

import { Toaster } from "react-hot-toast"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Toaster
      position="top-right"
      reverseOrder={false}
      toastOptions={{
        duration: 2500,
        style: {
          background: "#111",
          color: "#fff",
          fontWeight: "700",
          borderRadius: "0px",
          padding: "16px",
        },
      }}
    />

    <App />
  </React.StrictMode>
)
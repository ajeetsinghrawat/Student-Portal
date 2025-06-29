import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import OfflineSync from "./components/OfflineSync";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <>
      <OfflineSync />
      <ToastContainer position="bottom-right" />
    </>
  );
}

export default App;

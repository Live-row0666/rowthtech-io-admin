import React from "react";
import ReactDOM from 'react-dom';
import { HelmetProvider } from 'react-helmet-async';
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle";
import "../node_modules/font-awesome/css/font-awesome.min.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import './common.css';


const rootElement = document.getElementById("root");

// Check if the app is already hydrated
if (rootElement.hasChildNodes()) {
  ReactDOM.hydrate(
    <React.StrictMode>
      <HelmetProvider>
        <App />
        <ToastContainer />
      </HelmetProvider>
    </React.StrictMode>,
    rootElement
  );
} else {
  ReactDOM.render(
    <React.StrictMode>
      <HelmetProvider>
        <App />
        <ToastContainer />
      </HelmetProvider>
    </React.StrictMode>,
    rootElement
  );
}

reportWebVitals();
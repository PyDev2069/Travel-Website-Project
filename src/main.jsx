import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store.jsx";
import App from "./App.jsx";
import "./styles/main.scss";

// ✅ BrowserRouter  — gives the whole app access to React Router
// ✅ Provider       — gives the whole app access to the Redux store
//    (we'll use the store in Stage 6 for the admin blog upload feature)

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>
);

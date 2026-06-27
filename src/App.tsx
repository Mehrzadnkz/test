import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { load_initial_settings, Loading } from "./assets/functions/functions";
import Header from "@/components/layout/header.tsx";
import Main from "./page/main/main";
import Not_Found from "./page/404/NotFound";
import Login from "./page/account/auth";

const App = () => {
  Loading(true, 0);
  useEffect(() => {
    const hideLoading = () => {
      Loading(false);
    };
    load_initial_settings();
    setTimeout(() => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", hideLoading);
        return () => {
          document.removeEventListener("DOMContentLoaded", hideLoading);
        };
      } else {
        hideLoading();
      }
    }, 2500);
  }, []);
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Main />
            </>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Not_Found />} />
      </Routes>
    </>
  );
};

export default App;

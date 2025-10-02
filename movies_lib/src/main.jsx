import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {PublicClientApplication} from "@azure/msal-browser";
// import {MsalProvider} from "@azure/msal-react";
// import { msalConfig } from "./authConfig";
// import Filmes from "./components/Filmes";


import App from "./App";
import Home from "./pages/Home";
import Movie from "./pages/Movie";
import Search from "./pages/Search";

import "./index.css";



// const msalInstance = new PublicClientApplication(msalConfig);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* <MsalProvider instance={msalInstance}> */}
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route path="/" element={<Home />} />
          <Route path="movie/:id" element={<Movie />} />
          <Route path="search" element={<Search />} />
          {/* <Route path ="newmovie" element={<Filmes />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
      {/* </MsalProvider> */}

  </React.StrictMode>
);
import react from "react";
import Home from "./Home";
import Empresa from "./Empresa";
import Contato from "./Contato";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const appRoutes = () => {
    return (
        
            <Router>
                <Routes>
                    <Route path="/" element={<Home/>} />
                    <Route path="/Empresa" element={<Empresa />} />
                    <Route path="/Contato" element={<Contato />} />
                </Routes>

            </Router>

        
    )
    }
    export default appRoutes;
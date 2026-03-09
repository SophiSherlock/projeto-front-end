import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/HomePage";
import Layout from "./pages/Layout";
import Produtos from "./pages/ProductListingPage";
import NotFound from "./pages/Notfoud";
import Produto from "./pages/ProductViewPage";
import Login from "./pages/Login";


import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";


const App = () => {
    return ( 
        <>

        <BrowserRouter>
            
                <Routes>
                    <Route  path="/" element={<Layout />}>
                    <Route index element={<Home/>}/>
                    <Route path="/produtos" element={<Produtos/>}/>
                    <Route path="produto/:id" element={<Produto/>}/>
                    <Route path="login" element={<Login/>}/>
                    </Route>
                    <Route path="*" element={<NotFound/>} />

                </Routes>
            
        </BrowserRouter>
        </>
     );
}
 
export default App ;
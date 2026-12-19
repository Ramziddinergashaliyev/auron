import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/home/Home";
import Contact from "../pages/contact/Contact";
import Quality from "../pages/quality/Quality";
import Sustainability from "../pages/sustainability/Sustainability";
import Technology from "../pages/technology/Technology";
import About from "../pages/about/About";
import SingleCatalog from "../pages/singleCatalog/SingleCatalog";
import SingleProduct from "../pages/singleProduct/SingleProduct";
import Catalog from "../pages/catalog/Catalog";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/contact",
                element: <Contact />
            },
            {
                path: "/quality",
                element: <Quality />
            },
            {
                path: "/sustainability",
                element: <Sustainability />
            },
            {
                path: "/technology",
                element: <Technology />
            },
            {
                path: "/about",
                element: <About />
            },
            {
                path: "/categories/:id",
                element: <SingleCatalog />
            },
            {
                path: "/singleProduct/:id",
                element: <SingleProduct />
            },
            {
                path: "/product",
                element: <Catalog />
            }
        ]
    }
])

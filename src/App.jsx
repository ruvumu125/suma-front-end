// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.jsx";
import Login from "./pages/Login.jsx";
import Categories from "./pages/Categories.jsx";
import Products from "./pages/Products.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import {AuthProvider} from "./auth/AuthContext.jsx";
import SubCategories from "./pages/SubCategories.jsx";
import Brands from "./pages/Brands.jsx";
import Attributes from "./pages/Attributes.jsx";
import DeliveryZones from "./pages/DeliveryZones.jsx";
import ProductAdd from "./pages/ProductAdd.jsx";
import ProductEdit from "./pages/ProductEdit.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import SubCategoryAttributes from "./pages/SubCategoryAttributes.jsx";
import SubCategoryAttributeAdd from "./pages/SubCategoryAttributeAdd.jsx";
import SubCategoryAttributeEdit from "./pages/SubCategoryAttributeEdit.jsx";
import AttributeOptionAdd from "./pages/AttributeOptionAdd.jsx";
import AttributeOptions from "./pages/AttributeOptions.jsx";
import AttributeOptionEdit from "./pages/AttributeOptionEdit.jsx";

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* PUBLIC */}
                    <Route index element={<Login />} />

                    {/* PROTECTED */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/" element={<Layout />}>
                            <Route path="categories" element={<Categories />} />
                            <Route path="sub-categories" element={<SubCategories />} />
                            <Route path="brands" element={<Brands />} />
                            <Route path="attributes" element={<Attributes />} />
                            <Route path="attribute-options" element={<AttributeOptions />} />
                            <Route path="attribute-option-add" element={<AttributeOptionAdd />} />
                            <Route path="attribute-option-edit/:id" element={<AttributeOptionEdit />} />
                            <Route path="subcategorie-attributes" element={<SubCategoryAttributes />} />
                            <Route path="subcategorie-attribute-add" element={<SubCategoryAttributeAdd />} />
                            <Route path="subcategory-attribute-edit/:id" element={<SubCategoryAttributeEdit />} />
                            <Route path="delivery-zones" element={<DeliveryZones />} />
                            <Route path="product-add" element={<ProductAdd />} />
                            <Route path="product-edit/:id" element={<ProductEdit />} />
                            <Route path="product-details/:id" element={<ProductDetails />} />
                            <Route path="products" element={<Products />} />
                        </Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;

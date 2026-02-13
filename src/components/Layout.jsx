import React from 'react';
import Header from "./Header.jsx";
import Sidebar from "./sidebar/Sidebar.jsx";
import Footer from "./Footer.jsx";
import {Outlet} from "react-router-dom";
import DeleteCategoryModal from "./DeleteCategoryModal.jsx";

function Layout() {
    return (
        <>
            <div className="main-wrapper">
                <Header/>
                <Sidebar/>
                <div className="page-wrapper">
                    <div className="content">
                        <Outlet />
                    </div>
                    <Footer/>
                </div>
            </div>
            {/* DELET MODAL */}
            <DeleteCategoryModal />
        </>

    );
}

export default Layout;
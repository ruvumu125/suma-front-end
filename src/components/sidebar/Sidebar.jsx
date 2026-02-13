import React, {useEffect, useState} from 'react';
import {NavLink, useLocation} from "react-router-dom";
import menu from "./menu.config.jsx";
import {ChevronsLeft} from "react-feather";
function Sidebar() {

    const { pathname } = useLocation();
    const [openMenu, setOpenMenu] = useState(null);

    useEffect(() => {
        const activeIndex = menu.findIndex(item =>
            item.paths?.some(p => pathname === p || pathname.startsWith(p))
        );

        if (activeIndex !== -1) {
            setOpenMenu(activeIndex);
        }
    }, [pathname]);




    return (
        <div className="sidebar" id="sidebar">

            <div className="sidebar-logo">
                <a href="../../../index.html" className="logo logo-normal">
                    <img src="/assets/img/logo.svg" alt="Img"/>
                </a>
                <a href="../../../index.html" className="logo logo-white">
                    <img src="/assets/img/logo-white.svg" alt="Img"/>
                </a>
                <a href="../../../index.html" className="logo-small">
                    <img src="/assets/img/logo-small.png" alt="Img"/>
                </a>
                <a id="toggle_btn" href="javascript:void(0);">
                    <ChevronsLeft className="feather-16 rf-icon" />
                </a>
            </div>
            <div className="modern-profile p-3 pb-0">
                <div className="text-center rounded bg-light p-3 mb-4 user-profile">
                    <div className="avatar avatar-lg online mb-3">
                        <img src="/assets/img/customer15.jpg" alt="Img" className="img-fluid rounded-circle"/>
                    </div>
                    <h6 className="fs-14 fw-bold mb-1">Adrian Herman</h6>
                    <p className="fs-12 mb-0">System Admin</p>
                </div>
                <div className="sidebar-nav mb-3">
                    <ul className="nav nav-tabs nav-tabs-solid nav-tabs-rounded nav-justified bg-transparent" role="tablist">
                        <li className="nav-item"><a className="nav-link active border-0" href="#">Menu</a></li>
                        <li className="nav-item"><a className="nav-link border-0" href="chat.html">Chats</a></li>
                        <li className="nav-item"><a className="nav-link border-0" href="email.html">Inbox</a></li>
                    </ul>
                </div>
            </div>
            <div className="sidebar-header p-3 pb-0 pt-2">
                <div className="text-center rounded bg-light p-2 mb-4 sidebar-profile d-flex align-items-center">
                    <div className="avatar avatar-md online">
                        <img src="/assets/img/customer15.jpg" alt="Img" className="img-fluid rounded-circle"/>
                    </div>
                    <div className="text-start sidebar-profile-info ms-2">
                        <h6 className="fs-14 fw-bold mb-1">Adrian Herman</h6>
                        <p className="fs-12">System Admin</p>
                    </div>
                </div>
                <div className="d-flex align-items-center justify-content-between menu-item mb-3">
                    <div>
                        <a href="../../../index.html" className="btn btn-sm btn-icon bg-light">
                            <i className="ti ti-layout-grid-remove"></i>
                        </a>
                    </div>
                    <div>
                        <a href="chat.html" className="btn btn-sm btn-icon bg-light">
                            <i className="ti ti-brand-hipchat"></i>
                        </a>
                    </div>
                    <div>
                        <a href="email.html" className="btn btn-sm btn-icon bg-light position-relative">
                            <i className="ti ti-message"></i>
                        </a>
                    </div>
                    <div className="notification-item">
                        <a href="activities.html" className="btn btn-sm btn-icon bg-light position-relative">
                            <i className="ti ti-bell"></i>
                            <span className="notification-status-dot"></span>
                        </a>
                    </div>
                    <div className="me-0">
                        <a href="general-settings.html" className="btn btn-sm btn-icon bg-light">
                            <i className="ti ti-settings"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div className="sidebar-inner slimscroll">
                <div id="sidebar-menu" className="sidebar-menu">
                    <ul>
                        <li className="submenu-open">
                            <h6 className="submenu-hdr">Main</h6>
                            <ul>
                                {menu.map((item, index) => (
                                    <li key={index} className="submenu">
                                        <a
                                            href="#"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setOpenMenu(openMenu === index ? null : index);
                                            }}
                                            className={openMenu === index ? "active subdrop" : ""}
                                        >
                                            {item.icon && <i className={item.icon}></i>}
                                            <span>{item.label}</span>
                                            <span className="menu-arrow"></span>
                                        </a>

                                        <ul style={{ display: openMenu === index ? "block" : "none" }}>
                                            {item.children.map((child, i) => (
                                                <li key={i}>
                                                    <NavLink to={child.to}>
                                                        {child.label}
                                                    </NavLink>
                                                </li>
                                            ))}
                                        </ul>
                                    </li>
                                ))}
                            </ul>

                        </li>

                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;
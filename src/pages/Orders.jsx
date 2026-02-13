import React from 'react';
import { Edit } from "react-feather";
import { Trash2 } from "react-feather";
import { Eye } from "react-feather";

function Orders() {
    return (
        <>
            <div className="page-header">
                <div className="add-item d-flex">
                    <div className="page-title">
                        <h4 className="fw-bold">Order List</h4>
                        <h6>Manage your orders</h6>
                    </div>
                </div>
                <ul className="table-top-head">
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Pdf">
                            <img src="assets/img/icons/pdf.svg" alt="img"/>
                        </a>
                    </li>
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Excel">
                            <img src="assets/img/icons/excel.svg" alt="img"/>
                        </a>
                    </li>
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Refresh">
                            <i className="ti ti-refresh"></i>
                        </a>
                    </li>
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Collapse" id="collapse-header">
                            <i className="ti ti-chevron-up"></i>
                        </a>
                    </li>
                </ul>
            </div>
            <div className="card">
                <div className="card-header d-flex align-items-center justify-content-between flex-wrap row-gap-3">
                    <div className="search-set">
                        <div className="searchinputs input-group" id="dropdownMenuClickable"
                             data-bs-toggle="dropdown" data-bs-auto-close="outside">
                            <input type="text" placeholder="Search"/>
                            <div className="search-addon">
                                <span><i className="ti ti-search"></i></span>
                            </div>
                            <span className="input-group-text">

                            </span>
                        </div>
                    </div>
                    <div className="d-flex table-dropdown my-xl-auto right-content align-items-center flex-wrap row-gap-3">
                        <div className="dropdown me-2">
                            <a href="javascript:void(0);" className="dropdown-toggle btn btn-white btn-md d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                Product
                            </a>
                            <ul className="dropdown-menu  dropdown-menu-end p-3">
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Lenovo IdeaPad 3</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Beats Pro </a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Nike Jordan</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Apple Series 5 Watch</a>
                                </li>
                            </ul>
                        </div>
                        <div className="dropdown me-2">
                            <a href="javascript:void(0);" className="dropdown-toggle btn btn-white btn-md d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                Created By
                            </a>
                            <ul className="dropdown-menu  dropdown-menu-end p-3">
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">James Kirwin</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Francis Chang</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Antonio Engle</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Leo Kelly</a>
                                </li>
                            </ul>
                        </div>
                        <div className="dropdown me-2">
                            <a href="javascript:void(0);" className="dropdown-toggle btn btn-white btn-md d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                Category
                            </a>
                            <ul className="dropdown-menu  dropdown-menu-end p-3">
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Computers</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Electronics</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Shoe</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Electronics</a>
                                </li>
                            </ul>
                        </div>
                        <div className="dropdown me-2">
                            <a href="javascript:void(0);" className="dropdown-toggle btn btn-white btn-md d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                Brand
                            </a>
                            <ul className="dropdown-menu  dropdown-menu-end p-3">
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Lenovo</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Beats</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Nike</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Apple</a>
                                </li>
                            </ul>
                        </div>
                        <div className="dropdown">
                            <a href="javascript:void(0);" className="dropdown-toggle btn btn-white btn-md d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                Sort By : Last 7 Days
                            </a>
                            <ul className="dropdown-menu  dropdown-menu-end p-3">
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Recently Added</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Ascending</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Desending</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Last Month</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Last 7 Days</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table">
                            <thead className="thead-light">
                                <tr>

                                    <th>Order ID </th>
                                    <th>Customer</th>
                                    <th>Payment Type</th>
                                    <th>Amount</th>
                                    <th>Date & Time</th>
                                    <th>Status</th>
                                    <th class="no-sort"></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>

                                    <td>5655898 </td>
                                    <td>
                                        <div className="userimgname">
                                            <span className="avatar avatar-md me-2">
                                                <a href="javascript:void(0);" >
                                                    <img src="assets/img/user-30.jpg" alt="product"/>
                                                </a>
                                            </span>
                                            <a href="javascript:void(0);">James Kirwin</a>
                                        </div>
                                    </td>
                                    <td>PayPal</td>
                                    <td>$600</td>
                                    <td>24 Dec 2024, 04:12 PM</td>
                                    <td>
                                        <span className="bg-success fs-10 text-white p-1 rounded">
                                            <i className="ti ti-point-filled me-1"></i>Complete
                                        </span>
                                    </td>
                                    <td className="d-flex">
                                        <div className="edit-delete-action d-flex align-items-center">
                                            <a className="me-2 edit-icon  d-flex align-items-center border rounded p-2" href="invoice-details.html">
                                                <Eye size={18} color="#333" />
                                            </a>
                                            <a className="me-2 p-2 d-flex align-items-center border rounded" href="edit-product.html" >
                                                <Edit size={18} color="#333" />
                                            </a>
                                            <a className="p-2 d-flex align-items-center border rounded" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#delete">
                                                <Trash2 size={18} color="#333" />
                                            </a>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <br/>
                        <nav aria-label="Page navigation" className="pagination-style-3">
                            <ul className="pagination mb-0 flex-wrap">
                                <li className="page-item disabled">
                                    <a className="page-link" href="javascript:void(0);">
                                        Prev
                                    </a>
                                </li>
                                <li className="page-item active"><a className="page-link" href="javascript:void(0);">1</a></li>
                                <li className="page-item"><a className="page-link" href="javascript:void(0);">2</a></li>
                                <li className="page-item">
                                    <a className="page-link" href="javascript:void(0);">
                                        <i className="fas fa-ellipsis-h"></i>
                                    </a>
                                </li>
                                <li className="page-item"><a className="page-link" href="javascript:void(0);">16</a></li>
                                <li className="page-item">
                                    <a className="page-link text-primary" href="javascript:void(0);">
                                        Next
                                    </a>
                                </li>
                            </ul>
                        </nav>
                        <br/>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Orders;
import React from 'react';
import AddCategoryModal from "../components/category/AddCategoryModal.jsx";
import AddUserModal from "../components/user/AddUserModal.jsx";
import EditCategoryModal from "../components/category/EditCategoryModal.jsx";
import EditUserModal from "../components/user/EditUserModal.jsx";

function Users() {
    return (
        <>
            <div className="page-header">
                <div className="add-item d-flex">
                    <div className="page-title">
                        <h4 className="fw-bold">Users</h4>
                        <h6>Manage your users</h6>
                    </div>
                </div>
                <ul className="table-top-head">
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Pdf">
                            <img src="assets/img/pdf.svg" alt="img"/>
                        </a>
                    </li>
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Excel">
                            <img src="assets/img/excel.svg" alt="img"/>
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
                <div className="page-btn">
                    <a href="#" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#add-user">
                        <i className="ti ti-circle-plus me-1"></i>Add User
                    </a>
                </div>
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

                        <div className="dropdown">
                            <a href="javascript:void(0);" className="dropdown-toggle btn btn-white btn-md d-inline-flex align-items-center" data-bs-toggle="dropdown">
                                Status
                            </a>
                            <ul className="dropdown-menu  dropdown-menu-end p-3">
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Active</a>
                                </li>
                                <li>
                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">Inactive</a>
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
                                    <th>User Name</th>
                                    <th>Phone</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th className="no-sort"></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>

                                    <td>
                                        <div className="d-flex align-items-center">
                                            <a href="javascript:void(0);">Henry Bryant</a>
                                        </div>
                                    </td>
                                    <td>+12498345785</td>
                                    <td><a href="/cdn-cgi/l/email-protection" className="__cf_email__" data-cfemail="99f1fcf7ebe0d9fce1f8f4e9f5fcb7faf6f4">[email&#160;protected]</a></td>
                                    <td>Admin</td>
                                    <td><span className="d-inline-flex align-items-center p-1 pe-2 rounded-1 text-white bg-success fs-10"><i className="ti ti-point-filled me-1 fs-11"></i>Active</span></td>
                                    <td className="action-table-data">
                                        <div className="edit-delete-action">
                                            <a className="me-2 p-2 mb-0" href="javascript:void(0);">
                                                <i data-feather="eye" className="action-eye"></i>
                                            </a>
                                            <a className="me-2 p-2 mb-0" data-bs-toggle="modal" data-bs-target="#edit-user">
                                                <i data-feather="edit" className="feather-edit"></i>
                                            </a>
                                            <a data-bs-toggle="modal" data-bs-target="#delete-modal" className="p-2 mb-0" href="javascript:void(0);">
                                                <i data-feather="trash-2" className="feather-trash-2"></i>
                                            </a>
                                        </div>
                                    </td>
                                </tr>
                                <tr>

                                    <td>
                                        <div className="d-flex align-items-center">
                                            <a href="javascript:void(0);">Henry Bryant</a>
                                        </div>
                                    </td>
                                    <td>+12498345785</td>
                                    <td><a href="/cdn-cgi/l/email-protection" className="__cf_email__" data-cfemail="99f1fcf7ebe0d9fce1f8f4e9f5fcb7faf6f4">[email&#160;protected]</a></td>
                                    <td>Admin</td>
                                    <td><span className="d-inline-flex align-items-center p-1 pe-2 rounded-1 text-white bg-success fs-10"><i className="ti ti-point-filled me-1 fs-11"></i>Active</span></td>
                                    <td className="action-table-data">
                                        <div className="edit-delete-action">
                                            <a className="me-2 p-2 mb-0" href="javascript:void(0);">
                                                <i data-feather="eye" className="action-eye"></i>
                                            </a>
                                            <a className="me-2 p-2 mb-0" data-bs-toggle="modal" data-bs-target="#edit-user">
                                                <i data-feather="edit" className="feather-edit"></i>
                                            </a>
                                            <a data-bs-toggle="modal" data-bs-target="#delete-modal" className="p-2 mb-0" href="javascript:void(0);">
                                                <i data-feather="trash-2" className="feather-trash-2"></i>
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
            {/* ADD MODAL */}
            <AddUserModal />

            {/* EDIT MODAL */}
            <EditUserModal />
        </>
    );
}

export default Users;
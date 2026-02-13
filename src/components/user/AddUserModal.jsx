import React from 'react';

function AddUserModal() {
    return (
        <div className="modal fade" id="add-user">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="page-wrapper-new p-0">
                        <div className="content">
                            <div className="modal-header">
                                <div className="page-title">
                                    <h4>Add User</h4>
                                </div>
                                <button type="button" className="close" data-bs-dismiss="modal" aria-label="Close">
                                    <span aria-hidden="true">&times;</span>
                                </button>
                            </div>
                            <form action="">
                                <div className="modal-body">
                                    <div className="row">

                                        <div className="col-lg-12">
                                            <div className="mb-3">
                                                <label className="form-label">User<span className="text-danger ms-1">*</span></label>
                                                <input type="text" className="form-control"/>
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="mb-3">
                                                <label className="form-label">Role<span className="text-danger ms-1">*</span></label>
                                                <select className="select">
                                                    <option>Select</option>
                                                    <option>Admin</option>
                                                    <option>Manager</option>
                                                    <option>Salesman</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="mb-3">
                                                <label className="form-label">Email<span className="text-danger ms-1">*</span></label>
                                                <input type="email" className="form-control"/>
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="mb-3">
                                                <label className="form-label">Phone<span className="text-danger ms-1">*</span></label>
                                                <input type="tel" className="form-control"/>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn me-2 btn-secondary" data-bs-dismiss="modal">Cancel</button>
                                    <button type="submit" className="btn btn-primary">Add User</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddUserModal;
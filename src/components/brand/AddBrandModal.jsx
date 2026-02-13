// src/components/brand/AddBrandModal.jsx
import React, { useState } from "react";
import api from "../../api/api.jsx";

function AddBrandModal({ onBrandAdded }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [logo, setLogo] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [active, setActive] = useState(true);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState({});

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setErrors({});

        const formData = new FormData();
        formData.append("name", name);
        formData.append("description", description);
        formData.append("active", active);
        if (logo) formData.append("logo", logo);

        try {
            const res = await api.post("/brands", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (onBrandAdded) {
                onBrandAdded(res.data.data);
            }

            // reset form
            setName("");
            setDescription("");
            setLogo(null);
            setImagePreview(null);
            setActive(true);

            // fermer modal
            const modalEl = document.getElementById("add-brand");
            const modal = window.bootstrap.Modal.getInstance(modalEl);
            modal.hide();
        } catch (err) {
            if (err.response?.data?.data) {
                console.log(err);
                setErrors(err.response.data.data);
            } else {
                setError(err.response?.data?.message || "Erreur lors de l'ajout");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal fade" id="add-brand">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                        <div className="page-title">
                            <h4>Add Brand</h4>
                        </div>
                        <button
                            type="button"
                            className="close bg-danger text-white fs-16"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                        >
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="modal-body new-employee-field">

                            {error && (
                                <div className="alert alert-danger py-1">
                                    {error}
                                </div>
                            )}

                            {/* IMAGE */}
                            <div className="profile-pic-upload mb-3">
                                <div className="profile-pic brand-pic">
                                    {imagePreview ? (
                                        <img
                                            src={imagePreview}
                                            alt="preview"
                                            className="object-fit-contain"
                                        />
                                    ) : (
                                        <span>
                                            <i data-feather="plus-circle" className="plus-down-add"></i>
                                            {" "}Add Image
                                        </span>
                                    )}
                                </div>

                                <div>
                                    <div className="image-upload mb-0">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => {
                                                const file = e.target.files[0];
                                                setLogo(file);
                                                if (file) {
                                                    setImagePreview(URL.createObjectURL(file));
                                                }
                                            }}
                                        />
                                        <div className="image-uploads">
                                            <h4>Upload Image</h4>
                                        </div>
                                    </div>

                                    {errors.logo && (
                                        <div className="text-danger fs-12 mt-1">
                                            {errors.logo[0]}
                                        </div>
                                    )}

                                    <p className="mt-2">JPEG, PNG up to 2 MB</p>
                                </div>
                            </div>

                            {/* NAME */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Brand<span className="text-danger ms-1">*</span>
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                                {errors.name && (
                                    <div className="text-danger fs-12 mt-1">
                                        {errors.name[0]}
                                    </div>
                                )}
                            </div>

                            {/* DESCRIPTION */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Description<span className="text-danger ms-1">*</span>
                                </label>
                                <textarea
                                    className="form-control"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                ></textarea>
                                {errors.description && (
                                    <div className="text-danger fs-12 mt-1">
                                        {errors.description[0]}
                                    </div>
                                )}
                            </div>

                            {/* STATUS */}
                            <div className="mb-0">
                                <div className="status-toggle modal-status d-flex justify-content-between align-items-center">
                                    <span className="status-label">Status</span>
                                    <input
                                        type="checkbox"
                                        id="brand-status"
                                        className="check"
                                        checked={active}
                                        onChange={() => setActive(!active)}
                                    />
                                    <label htmlFor="brand-status" className="checktoggle"></label>
                                </div>
                            </div>

                        </div>

                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn me-2 btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >
                                {loading ? "Adding..." : "Add Brand"}
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </div>
    );
}

export default AddBrandModal;

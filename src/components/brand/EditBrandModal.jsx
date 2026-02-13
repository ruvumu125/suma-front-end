// src/components/brand/EditBrandModal.jsx
import React, { useEffect, useState } from "react";
import { X } from "react-feather";
import api from "../../api/api.jsx";
import { API_BASE_URL } from "../../config/env";

function EditBrandModal({ brand, onBrandUpdated }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [logo, setLogo] = useState(null);
    const [preview, setPreview] = useState("");
    const [active, setActive] = useState(true);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (brand) {
            setName(brand.name || "");
            setDescription(brand.description || "");
            setActive(!!brand.active);
            setPreview(
                brand.logo
                    ? `${API_BASE_URL}/storage/brand_logos/${brand.logo}`
                    : ""
            );
            setLogo(null);
            setErrors({});
            setError(null);
        }
    }, [brand]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setLogo(file);
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!brand) return;

        setLoading(true);
        setError(null);
        setErrors({});

        const formData = new FormData();
        formData.append("_method", "PUT");
        formData.append("name", name);
        formData.append("description", description);
        formData.append("active", active);
        if (logo) formData.append("logo", logo);

        try {
            const res = await api.post(`/brands/${brand.id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (onBrandUpdated) {
                onBrandUpdated(res.data.data);
            }

            // fermer modal
            const modalEl = document.getElementById("edit-brand");
            const modal = window.bootstrap.Modal.getInstance(modalEl);
            modal.hide();
        } catch (err) {
            if (err.response?.data?.data) {
                setErrors(err.response.data.data);
            } else {
                setError(err.response?.data?.message || "Erreur lors de la mise à jour");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal fade" id="edit-brand">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                        <div className="page-title">
                            <h4>Edit Brand</h4>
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
                                    {preview ? (
                                        <>
                                            <span>
                                                <img
                                                    src={preview}
                                                    alt="Img"
                                                    className="object-fit-contain"
                                                />
                                            </span>
                                            <a
                                                href="javascript:void(0);"
                                                className="remove-photo"
                                                onClick={() => {
                                                    setLogo(null);
                                                    setPreview("");
                                                }}
                                            >
                                                <X size={14} />
                                            </a>
                                        </>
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
                                            onChange={handleImageChange}
                                        />
                                        <div className="image-uploads">
                                            <h4>Change Image</h4>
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
                                        id="brand-edit-status"
                                        className="check"
                                        checked={active}
                                        onChange={() => setActive(!active)}
                                    />
                                    <label htmlFor="brand-edit-status" className="checktoggle"></label>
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
                                {loading ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </div>
    );
}

export default EditBrandModal;

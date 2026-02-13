// src/components/category/EditCategoryModal.jsx
import React, { useState, useEffect } from "react";
import { X } from "react-feather";
import api from "../../api/api.jsx";

function EditCategoryModal({ category, onCategoryUpdated }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [active, setActive] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState({});

    const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

    useEffect(() => {
        if (category) {
            setName(category.name || "");
            setDescription(category.description || "");
            setActive(!!category.active);
            setPreview(category.image ? `${baseUrl}/storage/category_images/${category.image}` : "");
        }
    }, [category]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setErrors({});

        const formData = new FormData();
        formData.append("_method", "PUT");
        formData.append("name", name);
        formData.append("description", description);
        if (image) formData.append("image", image);
        formData.append("active", active);

        try {
            const res = await api.post(`/categories/${category.id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            // ✅ mettre à jour la table côté parent
            if (onCategoryUpdated) {
                onCategoryUpdated(res.data.data); // renvoie la catégorie modifiée
            }

            // fermer le modal
            const modalEl = document.getElementById("edit-category");
            const modal = window.bootstrap.Modal.getInstance(modalEl);
            modal.hide();
        } catch (err) {
            console.error(err);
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
        <div className="modal fade" id="edit-category">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <div className="page-title">
                            <h4>Edit Sub Category</h4>
                        </div>
                        <button type="button" className="close bg-danger text-white fs-16" data-bs-dismiss="modal"
                                aria-label="Close">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">

                            {error && (
                                <div className="alert alert-danger py-1">{error}</div>
                            )}

                            {/* IMAGE */}
                            <div className="mb-3">
                                <div className="add-image-upload">
                                    <div className="add-image p-1 border-solid">
                                        {preview ? (
                                            <img src={preview} alt="preview" style={{ maxHeight: "80px", borderRadius: "4px" }} />
                                        ) : (
                                            <span className="fw-normal">
                                                <i data-feather="plus-circle" className="plus-down-add"></i> Add Image
                                            </span>
                                        )}
                                        {preview && (
                                            <a href="javascript:void(0);">
                                                <X
                                                    size={14}
                                                    className="x-square-add image-close remove-product fs-12 text-white bg-danger rounded-1 cursor-pointer"
                                                    onClick={() => { setImage(null); setPreview(""); }}
                                                />
                                            </a>
                                        )}
                                    </div>
                                    <div className="new-employee-field">
                                        <div className="mb-0">
                                            <div className="image-upload mb-2">
                                                <input type="file" onChange={handleImageChange} />
                                                <div className="image-uploads">
                                                    <h4 className="fs-13 fw-medium">Change Image</h4>
                                                </div>
                                            </div>
                                            {errors.image && <div className="text-danger fs-12 mt-1">{errors.image[0]}</div>}
                                            <span>JPEG, PNG up to 2 MB</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* NAME */}
                            <div className="mb-3">
                                <label className="form-label">Sub Category<span className="text-danger ms-1">*</span></label>
                                <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} />
                                {errors.name && <div className="text-danger fs-12 mt-1">{errors.name[0]}</div>}
                            </div>

                            {/* DESCRIPTION */}
                            <div className="mb-3">
                                <label className="form-label">Description<span className="text-danger ms-1">*</span></label>
                                <textarea
                                    className="form-control"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}>

                                </textarea>
                                {errors.description && <div className="text-danger fs-12 mt-1">{errors.description[0]}</div>}
                            </div>

                            {/* STATUS */}
                            <div className="mb-0">
                                <div className="status-toggle modal-status d-flex justify-content-between align-items-center">
                                    <span className="status-label">Status</span>
                                    <input type="checkbox" id="user3" className="check" checked={active} onChange={() => setActive(!active)} />
                                    <label htmlFor="user3" className="checktoggle"></label>
                                </div>
                            </div>

                        </div>

                        <div className="modal-footer">
                            <button type="button" className="btn me-2 btn-secondary" data-bs-dismiss="modal">Cancel</button>
                            <button
                                type="submit"
                                className="btn btn-primary d-flex align-items-center justify-content-center"
                                disabled={loading}
                                style={{ minWidth: "140px" }}
                            >
                                {loading ? (
                                    <span className="spinner-border spinner-border-sm" role="status"></span>
                                ) : "Save Changes"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default EditCategoryModal;

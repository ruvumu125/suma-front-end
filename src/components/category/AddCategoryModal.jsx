import React, { useState } from "react";
import api from "../../api/api.jsx";

function AddCategoryModal({ onCategoryAdded }) {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [active, setActive] = useState(true);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // erreurs de validation Laravel par champ
    const [errors, setErrors] = useState({});

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setErrors({});

        const formData = new FormData();
        formData.append("name", name);
        formData.append("description", description);
        formData.append("image", image);
        formData.append("active", active);

        try {
            const res = await api.post("/categories", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (onCategoryAdded) {
                onCategoryAdded(res.data);
            }

            // reset form
            setName("");
            setDescription("");
            setImage(null);
            setImagePreview(null);
            setActive(true);
            setErrors({});

            // fermer le modal Bootstrap
            const modalEl = document.getElementById("add-category");
            const modal = window.bootstrap.Modal.getInstance(modalEl);
            modal.hide();

        } catch (err) {
            console.error(err);

            // erreurs Laravel 422
            if (err.response?.data?.data) {
                setErrors(err.response.data.data);
            } else {
                setError(err.response?.data?.message || "Erreur lors de l'ajout");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal fade" id="add-category">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                        <div className="page-title">
                            <h4>Add Sub Category</h4>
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
                        <div className="modal-body">

                            {error && (
                                <div className="alert alert-danger py-1">
                                    {error}
                                </div>
                            )}

                            {/* IMAGE */}
                            <div className="mb-3">
                                <div className="add-image-upload">
                                    <div className="add-image">
                                        {imagePreview ? (
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                style={{
                                                    width: "100%",
                                                    height: "100%",
                                                    objectFit: "cover",
                                                    borderRadius: "6px",
                                                }}
                                            />
                                        ) : (
                                            <span className="fw-normal">
                                                <i
                                                    data-feather="plus-circle"
                                                    className="plus-down-add"
                                                ></i>{" "}
                                                Add Image
                                            </span>
                                        )}
                                    </div>

                                    <div className="new-employee-field">
                                        <div className="mb-0">
                                            <div className="image-upload mb-2">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => {
                                                        const file = e.target.files[0];
                                                        setImage(file);
                                                        if (file) {
                                                            setImagePreview(
                                                                URL.createObjectURL(file)
                                                            );
                                                        }
                                                    }}
                                                />
                                                <div className="image-uploads">
                                                    <h4 className="fs-13 fw-medium">
                                                        Upload Image
                                                    </h4>
                                                </div>
                                            </div>

                                            {errors.image && (
                                                <div className="text-danger fs-12 mt-1">
                                                    {errors.image[0]}
                                                </div>
                                            )}

                                            <span>JPEG, PNG up to 2 MB</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* NAME */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Sub Category
                                    <span className="text-danger ms-1">*</span>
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
                                    Description
                                    <span className="text-danger ms-1">*</span>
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
                                        id="user2"
                                        className="check"
                                        checked={active}
                                        onChange={() => setActive(!active)}
                                    />
                                    <label
                                        htmlFor="user2"
                                        className="checktoggle"
                                    ></label>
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
                                {loading ? "Adding..." : "Add Sub Category"}
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </div>
    );
}

export default AddCategoryModal;

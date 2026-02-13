// src/components/subcategory/EditSubCategoryModal.jsx
import React, { useEffect, useState } from "react";
import Select from "react-select";
import { X } from "react-feather";
import reactSelectStyles from "../../styles/reactSelectStyles.jsx";
import api from "../../api/api.jsx";
import { API_BASE_URL } from "../../config/env.js";

function EditSubCategoryModal({ subcategory, onSubCategoryUpdated }) {

    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [companyRate, setCompanyRate] = useState("");
    const [agentRate, setAgentRate] = useState("");
    const [active, setActive] = useState(true);

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState({});

    /* =========================
       FETCH CATEGORIES
    ========================= */
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await api.get("/categories");
                const options = res.data.data.categories.map(cat => ({
                    value: cat.id,
                    label: cat.name
                }));
                setCategories(options);
            } catch (err) {
                console.error(err);
            }
        };
        fetchCategories();
    }, []);

    /* =========================
       INIT FORM WITH DATA
    ========================= */
    useEffect(() => {
        if (subcategory) {
            setName(subcategory.name || "");
            setDescription(subcategory.description || "");
            setCompanyRate(subcategory.company_rate || "");
            setAgentRate(subcategory.agent_rate || "");
            setActive(!!subcategory.active);

            setSelectedCategory({
                value: subcategory.category_id,
                label: subcategory.category_name,
            });

            setPreview(
                subcategory.image
                    ? `${API_BASE_URL}/storage/sub_category_images/${subcategory.image}`
                    : ""
            );
        }
    }, [subcategory]);

    /* =========================
       IMAGE
    ========================= */
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);

        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    /* =========================
       SUBMIT
    ========================= */
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!subcategory) return;

        setLoading(true);
        setError(null);
        setErrors({});

        const formData = new FormData();
        formData.append("_method", "PUT");
        formData.append("category_id", selectedCategory?.value || "");
        formData.append("name", name);
        formData.append("description", description);
        formData.append("company_rate", companyRate);
        formData.append("agent_rate", agentRate);
        formData.append("active", active);

        if (image) {
            formData.append("image", image);
        }

        try {
            const res = await api.post(
                `/sub-categories/${subcategory.id}`,
                formData,
                { headers: { "Content-Type": "multipart/form-data" } }
            );

            if (onSubCategoryUpdated) {
                onSubCategoryUpdated(res.data.data);
            }

            const modalEl = document.getElementById("edit-subcategory");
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
        <div className="modal fade" id="edit-subcategory">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                        <div className="page-title">
                            <h4>Edit Sub Category</h4>
                        </div>
                        <button
                            type="button"
                            className="close bg-danger text-white fs-16"
                            data-bs-dismiss="modal"
                        >
                            <span>&times;</span>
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
                                            <img src={preview} alt="preview" style={{ maxHeight: "80px" }} />
                                        ) : (
                                            <span>Add Image</span>
                                        )}
                                        {preview && (
                                            <X
                                                size={14}
                                                className="x-square-add image-close text-white bg-danger rounded-1 cursor-pointer"
                                                onClick={() => {
                                                    setImage(null);
                                                    setPreview("");
                                                }}
                                            />
                                        )}
                                    </div>
                                    <div className="new-employee-field">
                                        <div className="mb-0">
                                            <div className="image-upload mb-2">
                                                <input type="file" onChange={handleImageChange}/>
                                                <div className="image-uploads">
                                                    <h4 className="fs-13 fw-medium">Change Image</h4>
                                                </div>
                                            </div>
                                            <span>JPEG, PNG up to 2 MB</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* CATEGORY */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Category<span className="text-danger">*</span>
                                </label>
                                <Select
                                    options={categories}
                                    value={selectedCategory}
                                    onChange={setSelectedCategory}
                                    styles={reactSelectStyles}
                                />
                                {errors.category_id && <div className="text-danger fs-12">{errors.category_id[0]}</div>}
                            </div>

                            {/* NAME */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Sub Category<span className="text-danger">*</span>
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                                {errors.name && <div className="text-danger fs-12">{errors.name[0]}</div>}
                            </div>

                            {/* DESCRIPTION */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Description<span className="text-danger">*</span>
                                </label>
                                <textarea
                                    className="form-control"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                                {errors.description && <div className="text-danger fs-12">{errors.description[0]}</div>}
                            </div>

                            {/* COMMISSIONS */}
                            <div className="row">
                                <div className="col-sm-6">
                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Company rate"
                                        value={companyRate}
                                        onChange={(e) => setCompanyRate(e.target.value)}
                                    />
                                </div>
                                <div className="col-sm-6">
                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Agent rate"
                                        value={agentRate}
                                        onChange={(e) => setAgentRate(e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* STATUS */}
                            <div className="mt-3">
                                <div className="status-toggle modal-status d-flex justify-content-between align-items-center">
                                    <span>Status</span>
                                    <input
                                        type="checkbox"
                                        id="editStatus"
                                        className="check"
                                        checked={active}
                                        onChange={() => setActive(!active)}
                                    />
                                    <label htmlFor="editStatus" className="checktoggle"></label>
                                </div>
                            </div>

                        </div>

                        <div className="modal-footer">
                            <button type="button" className="btn me-2 btn-secondary" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </div>
    );
}

export default EditSubCategoryModal;

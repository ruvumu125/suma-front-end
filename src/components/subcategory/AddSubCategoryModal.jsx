// src/components/subcategory/AddSubCategoryModal.jsx
import React, { useEffect, useState } from "react";
import Select from "react-select";
import reactSelectStyles from "../../styles/reactSelectStyles.jsx";
import api from "../../api/api.jsx";

function AddSubCategoryModal({ onSubCategoryAdded }) {
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const [name, setName] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [description, setDescription] = useState("");
    const [companyRate, setCompanyRate] = useState("");
    const [agentRate, setAgentRate] = useState("");
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [active, setActive] = useState(true);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState({});

    /* =======================
       FETCH CATEGORIES
    ======================= */
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await api.get("/categories");
                console.log(res);
                const options = res.data.data.map(cat => ({
                    value: cat.id,
                    label: cat.name,
                }));
                setCategories(options);
            } catch (err) {
                console.error("Erreur chargement catégories", err);
            }
        };
        fetchCategories();
    }, []);

    /* =======================
       IMAGE PREVIEW
    ======================= */
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);

        if (file) {
            setImagePreview(URL.createObjectURL(file));
        }
    };

    /* =======================
       SUBMIT
    ======================= */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setErrors({});

        const formData = new FormData();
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
            const res = await api.post("/sub-categories", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (onSubCategoryAdded) {
                onSubCategoryAdded(res.data);
            }

            // reset
            setSelectedCategory(null);
            setName("");
            setDescription("");
            setCompanyRate("");
            setAgentRate("");
            setImage(null);
            setImagePreview(null);
            setActive(true);
            setErrors({});

            // fermer modal
            const modalEl = document.getElementById("add-subcategory");
            const modal = window.bootstrap.Modal.getInstance(modalEl);
            modal.hide();

        } catch (err) {
            console.error(err);
            if (err.response?.data?.data) {
                setErrors(err.response?.data?.data);
            } else {
                setError("Erreur lors de l'ajout");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal fade" id="add-subcategory">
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
                        >
                            <span>&times;</span>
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
                                                alt="preview"
                                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                            />
                                        ) : (
                                            <span className="fw-normal">
                                                <i data-feather="plus-circle" className="plus-down-add"></i> Add Image
                                            </span>
                                        )}
                                    </div>
                                    <div className="new-employee-field">
                                        <div className="image-upload mb-2">
                                            <input type="file" accept="image/*" onChange={handleImageChange}/>
                                            <div className="image-uploads">
                                                <h4 className="fs-13 fw-medium">Upload Image</h4>
                                            </div>
                                        </div>

                                        {errors.image && (
                                            <div className="text-danger fs-12 mt-1">{errors.image[0]}</div>
                                        )}

                                        <span>JPEG, PNG up to 2 MB</span>
                                    </div>
                                </div>
                            </div>

                            {/* CATEGORY */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Category<span className="text-danger ms-1">*</span>
                                </label>
                                <Select
                                    options={categories}
                                    value={selectedCategory}
                                    onChange={setSelectedCategory}
                                    styles={reactSelectStyles}
                                    placeholder="Select..."
                                />
                                {errors.category_id && (
                                    <div className="text-danger fs-12 mt-1">{errors.category_id[0]}</div>
                                )}
                            </div>

                            {/* NAME */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Sub Category<span className="text-danger ms-1">*</span>
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                                {errors.name && (
                                    <div className="text-danger fs-12 mt-1">{errors.name[0]}</div>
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
                                />
                                {errors.description && (
                                    <div className="text-danger fs-12 mt-1">{errors.description[0]}</div>
                                )}
                            </div>

                            {/* COMMISSIONS */}
                            <div className="row">
                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Company commission rate</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={companyRate}
                                            onChange={(e) => setCompanyRate(e.target.value)}
                                        />
                                        {errors.company_rate && (
                                            <div className="text-danger fs-12 mt-1">{errors.company_rate[0]}</div>
                                        )}
                                    </div>
                                </div>

                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Agent commission rate</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={agentRate}
                                            onChange={(e) => setAgentRate(e.target.value)}
                                        />
                                        {errors.agent_rate && (
                                            <div className="text-danger fs-12 mt-1">{errors.agent_rate[0]}</div>
                                        )}
                                    </div>
                                </div>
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
                                    <label htmlFor="user2" className="checktoggle"></label>
                                </div>
                            </div>

                        </div>

                        <div className="modal-footer">
                            <button type="button" className="btn me-2 btn-secondary" data-bs-dismiss="modal">
                                Cancel
                            </button>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? "Adding..." : "Add Sub Category"}
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </div>
    );
}

export default AddSubCategoryModal;

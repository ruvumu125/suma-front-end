// src/components/attribute/EditAttributeModal.jsx
import React, { useState, useEffect } from "react";
import api from "../../api/api.jsx";
import Select from "react-select";
import reactSelectStyles from "../../styles/reactSelectStyles.jsx";

function EditAttributeModal({ attribute, onUpdated }) {
    const [name, setName] = useState("");
    const types = [
        { value: "text", label: "Texte" },
        { value: "number", label: "Nombre" },
        { value: "decimal", label: "Nombre décimal" },
        { value: "boolean", label: "Booléen" },
        { value: "select", label: "Liste déroulante" },
        { value: "multiselect", label: "Sélection multiple" },
        { value: "color", label: "Couleur" }
    ];
    const [selectedType, setSelectedType] = useState(null);
    const [active, setActive] = useState(true);
    const [isRequired, setIsRequired] = useState(false);
    const [isVariant, setIsVariant] = useState(false);
    const [description, setDescription] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState({});

    // 🔁 remplir le formulaire quand on clique sur edit
    useEffect(() => {
        if (attribute) {
            console.log(attribute);
            setName(attribute.name || "");
            const typeLabels = {
                text: "Texte",
                number: "Nombre",
                decimal: "Nombre décimal",
                boolean: "Booléen",
                select: "Liste déroulante",
                multiselect: "Sélection multiple",
                color: "Couleur",
            };
            setSelectedType({
                value: attribute.type,
                label: typeLabels[attribute.type] || attribute.type,
            });
            setDescription(attribute.description || "");
            setIsRequired(!!attribute.is_required);
            setIsVariant(!!attribute.is_variant);
            setActive(!!attribute.active);
        }
    }, [attribute]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setErrors({});

        const formData = new FormData();
        formData.append("_method", "PUT");
        formData.append("name", name);
        formData.append("type", selectedType?.value || "");
        formData.append("description", description);
        formData.append("active", active ? 1 : 0);
        formData.append("is_required", isRequired ? 1 : 0);
        formData.append("is_variant", isVariant ? 1 : 0);

        try {
            const res = await api.post(`/attributes/${attribute.id}`, formData);

            // ✅ mise à jour immédiate de la table (comme categories)
            if (onUpdated) {
                onUpdated(res.data.data);
            }

            // fermer le modal
            const modalEl = document.getElementById("edit-variant");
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
        <div className="modal fade" id="edit-variant">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                        <div className="page-title">
                            <h4>Edit Variant</h4>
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

                            {/* NAME */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Variant<span className="text-danger ms-1">*</span>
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
                            {/* TYPE */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Type<span className="text-danger">*</span>
                                </label>
                                <Select
                                    options={types}
                                    value={selectedType}
                                    onChange={setSelectedType}
                                    styles={reactSelectStyles}
                                />
                                {errors.type && <div className="text-danger fs-12">{errors.type[0]}</div>}
                            </div>
                            {/* DESCRIPTION */}
                            <div className="mb-3">
                                <label className="form-label">
                                    Description
                                </label>
                                <textarea
                                    placeholder="Description"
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

                            <div className="row">
                                <div className="col-lg-4 col-sm-6 col-12">
                                    {/* STATUS */}
                                    <div className="form-check form-check-md form-switch">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            role="switch"
                                            id="user2"
                                            checked={active}
                                            onChange={() => setActive(!active)}
                                        />
                                        <label className="form-check-label" htmlFor="user2">Status</label>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-sm-6 col-12">
                                    {/* EST OBLIGATOIRE */}
                                    <div className="form-check form-check-md form-switch">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            role="switch"
                                            id="isRequired"
                                            checked={isRequired}
                                            onChange={() => setIsRequired(!isRequired)}
                                        />
                                        <label className="form-check-label" htmlFor="isRequired">Obligatoire ?</label>
                                    </div>
                                </div>

                                <div className="col-lg-4 col-sm-6 col-12">
                                    {/* EST OBLIGATOIRE */}
                                    <div className="form-check form-check-md form-switch">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            role="switch"
                                            id="isVariant"
                                            checked={isVariant}
                                            onChange={() => setIsVariant(!isVariant)}
                                        />
                                        <label className="form-check-label" htmlFor="isVariant">variante ?</label>
                                    </div>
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

export default EditAttributeModal;

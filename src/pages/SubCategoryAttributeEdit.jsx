import React, { useEffect, useState } from 'react';
import SkeletonSelect from "../components/skeletons/SkeletonSelect.jsx";
import Select from "react-select";
import reactSelectStyles from "../styles/reactSelectStyles.jsx";
import AttributeSkeletonRowAdd from "../components/skeletons/AttributeSkeletonRowAdd.jsx";
import api from "../api/api.jsx";
import { useNavigate, useParams } from "react-router-dom";

function SubCategoryAttributeEdit() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [subcategories, setSubcategories] = useState([]);
    const [attributes, setAttributes] = useState([]);
    const [selectedSubCategory, setSelectedSubCategory] = useState(null);
    const [attributeStates, setAttributeStates] = useState({});

    const [loading, setLoading] = useState(false);
    const [loadingAttributes, setLoadingAttributes] = useState(true);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState({});

    /* =======================
       FETCH SUB-CATEGORIES & ATTRIBUTES LIST
    ======================= */
    useEffect(() => {
        setLoadingAttributes(true);

        Promise.all([
            api.get("/sub-categories"),
            api.get("/attributes/list")
        ]).then(([scRes, attrRes]) => {
            setSubcategories(
                scRes.data.data.map(sc => ({
                    value: sc.id,
                    label: sc.name
                }))
            );
            setAttributes(attrRes.data.data);
        }).finally(() => {
            setLoadingAttributes(false);
        });

    }, []);

    /* =======================
       FETCH SUBCATEGORY WITH ATTRIBUTES (EDIT MODE)
    ======================= */
    useEffect(() => {
        if (!id) return;

        const fetchSubCategory = async () => {
            

            const res = await api.get(`/sub-categories/sub-category/with-attributes/${id}`);
            const data = res.data.data;

            // Sub-category select
            setSelectedSubCategory({
                value: data.id,
                label: data.name
            });

            // Init attribute states
            const initStates = {};
            data.attributes.forEach(attr => {
                initStates[attr.id] = {
                    active: attr.is_visible,
                    required: attr.is_required
                };
            });

            setAttributeStates(initStates);
            setLoading(false);
        };

        fetchSubCategory();
    }, [id]);

    /* =======================
       HANDLERS
    ======================= */
    const handleSubCategoryChange = (value) => {
        setSelectedSubCategory(value);
        setErrors(prev => ({ ...prev, sub_category_id: null }));
        setError(null);
    };

    const handleActiveChange = (id, value) => {
        setAttributeStates(prev => ({
            ...prev,
            [id]: {
                ...prev[id],
                active: value,
                required: value ? prev[id]?.required : false
            }
        }));
    };

    const handleRequiredChange = (id, value) => {
        setAttributeStates(prev => ({
            ...prev,
            [id]: {
                ...prev[id],
                required: value
            }
        }));
    };

    /* =======================
       SAVE
    ======================= */
    const handleSave = async () => {
        if (!selectedSubCategory) {
            setErrors({ sub_category_id: ["Sub-category is required"] });
            return;
        }

        setLoading(true);
        setError(null);
        setErrors({});

        const attributesPayload = Object.entries(attributeStates)
            .filter(([_, state]) => state.active)
            .map(([attributeId, state], index) => ({
                attribute_id: Number(attributeId),
                is_required: state.required ?? false,
                is_visible: true,
                sort_order: index
            }));

        try {
            await api.post("/sub-category-attributes/sync", {
                sub_category_id: selectedSubCategory.value,
                attributes: attributesPayload
            });

            alert("Attributs mis à jour avec succès");
            navigate(-1);

        } catch (err) {
            if (err.response?.data?.errors) {
                setErrors(err.response.data.errors);
            } else {
                setError(err.response?.data?.message || "Erreur lors de l'enregistrement");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* HEADER */}
            <div className="page-header">
                <div className="page-title">
                    <h4 className="fw-bold">Variant Attributes</h4>
                    <h6>Edit sub-category attributes</h6>
                </div>
            </div>

            <div className="card">
                <div className="card-body">

                    {error && (
                        <div className="alert alert-danger mb-3">
                            {error}
                        </div>
                    )}

                    {/* SUB CATEGORY */}
                    <div className="mb-4">
                        <label className="form-label">
                            Sub-category <span className="text-danger">*</span>
                        </label>

                        {loadingAttributes ? (
                            <SkeletonSelect />
                        ) : (
                            <>
                                <Select
                                    options={subcategories}
                                    value={selectedSubCategory}
                                    onChange={handleSubCategoryChange}
                                    styles={reactSelectStyles}
                                    isDisabled
                                />
                                {errors.sub_category_id && (
                                    <div className="text-danger fs-12 mt-1">
                                        {errors.sub_category_id[0]}
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* ATTRIBUTES */}
                    <div className="row">
                        <label className="form-label">
                            Attributes <span className="text-danger">*</span>
                        </label>

                        {errors.attributes && (
                            <div className="col-12">
                                <div className="alert alert-danger py-1 mb-3">
                                    {errors.attributes[0]}
                                </div>
                            </div>
                        )}

                        {loadingAttributes ? (
                            Array.from({ length: 6 }).map((_, i) => (
                                <AttributeSkeletonRowAdd key={i} />
                            ))
                        ) : (
                            attributes.map(attr => {
                                const state = attributeStates[attr.id] || {
                                    active: false,
                                    required: false
                                };

                                return (
                                    <div key={attr.id} className="col-lg-4 col-sm-6 col-12 mb-3">
                                        <div className="border p-2 br-8 border-primary">
                                            <div className="d-flex justify-content-between align-items-center">

                                                <div className="form-check">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        checked={state.active}
                                                        onChange={e =>
                                                            handleActiveChange(attr.id, e.target.checked)
                                                        }
                                                    />
                                                    <label className="form-check-label">
                                                        {attr.name}
                                                    </label>
                                                </div>

                                                <div className="form-check form-switch">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        checked={state.required}
                                                        disabled={!state.active}
                                                        onChange={e =>
                                                            handleRequiredChange(attr.id, e.target.checked)
                                                        }
                                                    />
                                                    <label className="form-check-label">
                                                        Obligatoire
                                                    </label>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* SAVE */}
                    <div className="mt-4 text-end">
                        <button
                            className="btn btn-primary"
                            disabled={loading}
                            onClick={handleSave}
                        >
                            {loading ? "Enregistrement..." : "Mettre à jour"}
                        </button>
                    </div>

                </div>
            </div>
        </>
    );
}

export default SubCategoryAttributeEdit;

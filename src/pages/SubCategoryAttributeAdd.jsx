import React, { useEffect, useState } from "react";
import api from "../api/api.jsx";
import Select from "react-select";
import reactSelectStyles from "../styles/reactSelectStyles.jsx";
import AttributeSkeletonRowAdd from "../components/skeletons/AttributeSkeletonRowAdd.jsx";
import SkeletonSelect from "../components/skeletons/SkeletonSelect.jsx";

function SubCategoryAttributeAdd() {

    const [subcategories, setSubcategories] = useState([]);
    const [attributes, setAttributes] = useState([]);
    const [selectedSubCategory, setSelectedSubCategory] = useState(null);
    const [attributeStates, setAttributeStates] = useState({});

    const [loading, setLoading] = useState(false);
    const [loadingAttributes, setLoadingAttributes] = useState(true);
    const [error, setError] = useState(null);          // erreur globale
    const [errors, setErrors] = useState({});          // erreurs par champ

    /* =======================
       FETCH INITIAL DATA
    ======================= */
    useEffect(() => {
        setLoadingAttributes(true);

        api.get("/sub-categories").then(res => {
            setSubcategories(
                res.data.data.map(sc => ({
                    value: sc.id,
                    label: sc.name
                }))
            );
        });

        api.get("/attributes/list")
            .then(res => {
                setAttributes(res.data.data);
            })
            .finally(() => {
                setLoadingAttributes(false);
            });

    }, []);

    /* =======================
       LOAD ATTRIBUTES BY SUB CATEGORY
    ======================= */
    useEffect(() => {
        if (!selectedSubCategory) return;

        api.get(`/sub-category-attributes/${selectedSubCategory.value}`)
            .then(res => {
                const initStates = {};

                res.data.data.forEach(item => {
                    initStates[item.attribute_id] = {
                        active: item.is_visible,
                        required: item.is_required,
                    };
                });

                setAttributeStates(initStates);
            });
    }, [selectedSubCategory]);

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
                active: value
            }
        }));

        if (errors.attributes) {
            setErrors(prev => ({ ...prev, attributes: null }));
        }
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
       SAVE TO BACKEND
    ======================= */
    const handleSave = async () => {
        setLoading(true);
        setError(null);
        setErrors({});

        const attributesPayload = Object.entries(attributeStates)
            .filter(([_, state]) => state.active === true)
            .map(([attributeId, state], index) => ({
                attribute_id: Number(attributeId),
                is_required: state.required ?? false,
                is_visible: true,
                sort_order: index
            }));

        try {
            await api.post("/sub-category-attributes/sync", {
                sub_category_id: selectedSubCategory?.value,
                attributes: attributesPayload
            });

            alert("Attributs enregistrés avec succès");

        } catch (err) {
            console.error(err);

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
                    <h6>Manage your variant attributes</h6>
                </div>
            </div>

            <div className="card">
                <div className="card-body">

                    {/* ERREUR GLOBALE */}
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
                            <SkeletonSelect/>
                        ) : (
                            <>
                                <Select
                                    options={subcategories}
                                    value={selectedSubCategory}
                                    onChange={handleSubCategoryChange}
                                    styles={reactSelectStyles}
                                    placeholder="Select sub-category..."
                                />
                                {errors.sub_category_id && (
                                    <div className="text-danger fs-12 mt-1">
                                        {errors.sub_category_id[0]}
                                    </div>
                                )}
                            </>
                        )}
                    </div>



                    {/* ATTRIBUTES LIST */}
                    <div className="row">
                        <label className="form-label">
                            Sub-category <span className="text-danger">*</span>
                        </label>
                        {/* ERREUR ATTRIBUTES (AUCUN COCHÉ) */}
                        {errors.attributes && (
                            <div className="col-lg-12 col-sm-12 col-12">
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
                                    required: false,
                                };

                                return (
                                    <div
                                        key={attr.id}
                                        className="col-lg-4 col-sm-6 col-12 mb-3"
                                    >
                                        <div className="border p-2 br-8 border-primary">
                                            <div className="d-flex justify-content-between align-items-center">

                                                {/* ACTIVE */}
                                                <div className="form-check">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        checked={state.active}
                                                        onChange={(e) =>
                                                            handleActiveChange(
                                                                attr.id,
                                                                e.target.checked
                                                            )
                                                        }
                                                    />
                                                    <label className="form-check-label">
                                                        {attr.name}
                                                    </label>
                                                </div>

                                                {/* REQUIRED */}
                                                <div className="form-check form-switch">
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        checked={state.required}
                                                        disabled={!state.active}
                                                        onChange={(e) =>
                                                            handleRequiredChange(
                                                                attr.id,
                                                                e.target.checked
                                                            )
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

                    {/* ERREURS ATTRIBUTES.* */}
                    {Object.keys(errors)
                        .filter(key => key.startsWith("attributes."))
                        .map(key => (
                            <div key={key} className="text-danger fs-12">
                                {errors[key][0]}
                            </div>
                        ))}

                    {/* SAVE BUTTON */}
                    <div className="mt-4 text-end">
                        <button
                            className="btn btn-primary"
                            disabled={loading}
                            onClick={handleSave}
                        >
                            {loading ? "Enregistrement..." : "Enregistrer"}
                        </button>
                    </div>

                </div>
            </div>
        </>
    );
}

export default SubCategoryAttributeAdd;

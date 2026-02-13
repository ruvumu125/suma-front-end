import React, {useEffect, useState} from 'react';
import SkeletonSelect from "../components/skeletons/SkeletonSelect.jsx";
import Select from "react-select";
import reactSelectStyles from "../styles/reactSelectStyles.jsx";
import {PlusCircle, Trash2} from "react-feather";
import api from "../api/api.jsx";
import {useNavigate, useParams} from "react-router-dom";
import AttributeOptionSkeleton from "../components/skeletons/AttributeOptionSkeleton.jsx";

function AttributeOptionEdit() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [attributes, setAttributes] = useState([]);
    const [selectedAttribute, setSelectedAttribute] = useState(null);
    const [optionRows, setOptionRows] = useState([
        { label: "", is_active: false}
    ]);

    const [loading, setLoading] = useState(false);
    const [loadingAttributes, setLoadingAttributes] = useState(true);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState({});
    const [savingErrors, setSavingErrors] = useState({});

    /* =======================
       FETCH ATTRIBUTES LIST
    ======================= */
    useEffect(() => {
        api.get("/attributes/list").then(res => {
            setAttributes(
                res.data.data.map(attr => ({
                    value: attr.id,
                    label: attr.name
                }))
            );
        });
    }, []);

    /* =======================
       FETCH EXISTING OPTIONS
    ======================= */
    useEffect(() => {

        if (!id) return;
        const fetchSubCategory = async () => {

            const res = await api.get(`/attributes/${id}`);
            const options = res.data.data.options;

            // select
            setSelectedAttribute({
                value: res.data.data.id,
                label: res.data.data.name
            });

            // options
            setOptionRows(
                options.map(opt => ({
                    label: opt.label,
                    is_active: opt.is_active
                }))
            );
            console.log(res);
            setLoadingAttributes(false);
        };

        fetchSubCategory();
    }, [id]);

    /* =======================
       HANDLERS
    ======================= */
    const handleOptionChange = (index, field, value) => {
        setOptionRows(prev => {
            const copy = [...prev];
            copy[index][field] = value;
            return copy;
        });
    };

    const addRow = () => {
        setOptionRows(prev => [...prev, {
            id: null,          // 👈 nouvelle option
            label: "",
            is_active: false
        }]);
    };

    const removeRow = (index) => {
        setOptionRows(prev => prev.filter((_, i) => i !== index));
    };

    /* =======================
       SAVE TO BACKEND
    ======================= */
    const handleSave = async () => {
        setLoading(true);
        setError(null);
        setSavingErrors({});

        // Construire le payload, même si selectedAttribute est null
        const optionsPayload = optionRows.map((row, index) => ({
            label: row.label || "",
            is_active: row.is_active ?? false,
            sort_order: index
        }));

        try {
            // Appel API
            await api.post("/attributes/attribute-options/sync", {
                attribute_id: selectedAttribute?.value || null, // null si rien n'est sélectionné
                options: optionsPayload
            });

            alert("Options enregistrées avec succès");

        } catch (err) {

            if (err.response?.data?.errors) {
                setSavingErrors(err.response.data.errors);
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
                                    value={selectedAttribute}
                                    options={attributes}
                                    styles={reactSelectStyles}
                                    isDisabled
                                />
                                {savingErrors.attribute_id && (
                                    <div className="text-danger fs-12 mt-1">
                                        {savingErrors.attribute_id[0]}
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* ATTRIBUTES LIST */}
                    <div className="row select-color-add">
                        <label className="form-label">
                            Options <span className="text-danger">*</span>
                        </label>

                        <div className="col-lg-12 col-sm-12 col-12">
                            <div className="mb-3">

                                {loadingAttributes ? (
                                    <>
                                        <AttributeOptionSkeleton rows={optionRows.length || 3} />
                                        <AttributeOptionSkeleton rows={optionRows.length || 3} />
                                        <AttributeOptionSkeleton rows={optionRows.length || 3} />
                                        <AttributeOptionSkeleton rows={optionRows.length || 3} />
                                        <AttributeOptionSkeleton rows={optionRows.length || 3} />
                                    </>

                                ) : (
                                    optionRows.map((row, index) => (
                                        <div className="row" key={index} style={{marginBottom:"15px"}}>
                                            <div className="col-lg-5 col-sm-5 col-5">

                                                <input
                                                    type="text"
                                                    className={`form-control ${
                                                        savingErrors?.[`options.${index}.label`] ? "is-invalid" : ""
                                                    }`}
                                                    placeholder="Option"
                                                    value={row.label}
                                                    onChange={e => handleOptionChange(index, 'label', e.target.value)}
                                                />
                                                {savingErrors[`options.${index}.label`] && (
                                                    <div className="invalid-feedback">
                                                        {savingErrors[`options.${index}.label`][0]}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="col-lg-5 col-sm-5 col-5">
                                                <div
                                                    className="form-check form-check-lg form-switch"
                                                    style={{
                                                        border: '1px solid #FE9F43',
                                                        padding: '5px 10px', // padding: haut/bas | gauche/droite
                                                        display: 'flex',     // pour que checkbox et label restent alignés
                                                        alignItems: 'center', // alignement vertical centré
                                                        borderRadius: '4px'
                                                    }}
                                                >
                                                    <input
                                                        className="form-check-input"
                                                        type="checkbox"
                                                        role="switch"
                                                        id={`switch-lg-${index}`}
                                                        checked={row.is_active}
                                                        onChange={e => handleOptionChange(index, 'is_active', e.target.checked)}
                                                        style={{ margin: 0 }} // supprime les marges bootstrap par défaut
                                                    />
                                                    <label
                                                        className="form-check-label"
                                                        htmlFor="switch-lg"
                                                        style={{ marginLeft: '8px' }} // petit espace entre checkbox et label
                                                    >
                                                        Obligatoire
                                                    </label>
                                                </div>
                                            </div>

                                            {index !== 0 && (
                                                <div className="col-lg-2 col-sm-2 col-2 ps-0">
                                                    <div className="add-icon tab">
                                                        <button
                                                            onClick={() => removeRow(index)}
                                                            className="btn btn-danger">
                                                            <Trash2
                                                                size={14}
                                                                style={{
                                                                    width: "14px",
                                                                    height: "14px",
                                                                    minWidth: "14px",
                                                                    minHeight: "14px",
                                                                }}
                                                            />
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                            <div className="mb-3">
                                <button
                                    onClick={addRow}
                                    type="button"
                                    className="btn btn-primary">
                                    <PlusCircle size={16} /> Nouveau
                                </button>
                            </div>
                        </div>

                    </div>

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

export default AttributeOptionEdit;
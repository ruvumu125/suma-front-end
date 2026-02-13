import React, {useEffect, useRef, useState} from 'react';
import Select from "react-select";
import reactSelectStyles from "../styles/reactSelectStyles";
import {Plus, PlusCircle, Trash2, X, XSquare} from "react-feather";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import api from "../api/api.jsx";

function ProductAdd() {

    /* =======================
       STATES
    ======================= */
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [subcategories, setSubcategories] = useState([]);
    const [selectedSubCategory, setSelectedSubCategory] = useState(null);
    const [attributes, setAttributes] = useState([]);
    const [brands, setBrands] = useState([]);
    const [caracteristics, setCaracteristics] = useState([]);
    const [savingErrors, setSavingErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [productPriceRow, setProductPriceRow] = useState([{
        label: "",
        quantity: "",
        price: "",
        is_default: false
    }]);


    /* =======================
       QUILL
    ======================= */
    const editorRef = useRef(null);
    const quillInstance = useRef(null);

    useEffect(() => {
        if (editorRef.current && !quillInstance.current) {
            quillInstance.current = new Quill(editorRef.current, {
                theme: "snow",
                placeholder: "Write product description..."
            });

            quillInstance.current.on("text-change", () => {
                const html = quillInstance.current.root.innerHTML;

                setProductData(prev => ({
                    ...prev,
                    description: html
                }));
            });
        }
    }, []);


    /* =======================
       FETCH DATA
    ======================= */
    useEffect(() => {
        api.get("/categories").then(res => {
            setCategories(res.data.data.map(c => ({ value: c.id, label: c.name })));
        });

        api.get("/brands").then(res => {
            setBrands(res.data.data.map(b => ({ value: b.id, label: b.name })));
        });

        api.get("/attributes").then(res => {
            setCaracteristics(res.data.data.map(a => ({ value: a.id, label: a.name, type: a.type, })));
        });
    }, []);

    useEffect(() => {
        if (!selectedCategory) {
            setSubcategories([]);
            return;
        }

        api.get(`/categories/subcategories/${selectedCategory.value}`)
            .then(res => {
                setSubcategories(res.data.data.map(s => ({
                    value: s.id,
                    label: s.name,
                })));
            });
    }, [selectedCategory]);

    useEffect(() => {
        if (!selectedSubCategory) {
            setAttributes([]);
            return;
        }

        api.get(`/sub-category-attributes/sub-category/${selectedSubCategory.value}`)
            .then(res => {

                const rows = res.data.data.map(attr => ({
                    attribute_id: attr.id,
                    name: attr.name,
                    type: attr.type,
                    options: attr.options || [],
                    value: "",
                }));

                setAttributeRows(rows);
            });

        api.get(`/sub-category-attributes/sub-category/variant-attributes/${selectedSubCategory.value}`)
            .then(res => {

                const rows = res.data.data.map(attr => ({
                    attribute_id: attr.id,
                    name: attr.name,
                    type: attr.type,
                    options: attr.options || [],
                    value: "",
                }));
                console.log(rows);
                setAttributeVariantRows(rows);
            });


    }, [selectedSubCategory]);



    /* =======================
       HANDLERS
    ======================= */
    const [previewUrls, setPreviewUrls] = useState([]);
    const [attributeRows, setAttributeRows] = useState([]);
    const [attributeVariantRows, setAttributeVariantRows] = useState([]);
    const [selectedOptions, setSelectedOptions] = useState({});
    const [selectedAttributeVariants, setSelectedAttributeVariants] = useState({});
    const [generatedVariants, setGeneratedVariants] = useState([]);


    const [productData, setProductData] = useState({
        subcategory_id: "",
        brand_id: "",
        name: "",
        description: "",
        // Commissions (optionnelles mais liées)
        company_rate: "",
        agent_rate: "",
        // Photos (obligatoire, au moins 1)
        photos: [],

        // Variants (obligatoire, au moins 1)
        variants: [
            {
                name: "",
                sku: "",
                price: "",
                stock: "",
                weight: "",
                volumetric_weight: "",
            }
        ]
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setProductData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    const handleSelectChange = (option) => {
        setSelectedSubCategory(option);

        setProductData(prev => ({
            ...prev,
            subcategory_id: option ? option.value : null
        }));
    };

    const handleProductPricesChange = (index, field, value) => {
        setProductPriceRow(prev => {
            const copy = [...prev];
            copy[index][field] = value;
            return copy;
        });
    };

    const addProductPricesRow = () => {
        setProductPriceRow(prev => [...prev, { label: "", quantity: "", price: "", is_default: false}]);
    };

    const removeProductPricesRow = (index) => {
        setProductPriceRow(prev => prev.filter((_, i) => i !== index));
    };

    const toggleOption = (attributeId, optionId) => {
        setSelectedOptions(prev => {
            const current = prev[attributeId] || [];
            return {
                ...prev,
                [attributeId]: current.includes(optionId)
                    ? current.filter(id => id !== optionId)
                    : [...current, optionId],
            };
        });
    };

    // Fonction utilitaire pour générer toutes les combinaisons
    function cartesianProduct(...arrays) {
        return arrays.reduce((acc, curr) => {
            const result = [];
            acc.forEach((a) => {
                curr.forEach((b) => {
                    result.push([...a, b]);
                });
            });
            return result;
        }, [[]]);
    }

    // Lorsque tu veux générer les combinaisons sélectionnées
    const generateVariants = () => {
        if (!attributeVariantRows.length) return;

        // Récupère toutes les options sélectionnées
        const selectedOptionsPerAttribute = attributeVariantRows.map(attr => {
            const options = selectedOptions[attr.attribute_id] || [];
            return options.map(optId => ({
                attributeId: attr.attribute_id,
                attributeName: attr.name,
                optionId: optId,
                optionLabel: attr.options.find(o => o.id === optId)?.label || ""
            }));
        }).filter(arr => arr.length > 0);

        if (!selectedOptionsPerAttribute.length) return;

        // Combiner toutes les options pour créer les variantes
        const combinations = cartesianProduct(...selectedOptionsPerAttribute);

        const variants = combinations.map((combo, index) => ({
            id: index,
            attributes: combo,
            sku: "",          // <-- SKU vide par défaut
            stock: "",         // stock initial
            active: true,     // actif par défaut
        }));

        setGeneratedVariants(variants);
    };

    const handleAddItem = (field, newItem) => {

        setProductData((prevData) => ({
            ...prevData,
            [field]: [...prevData[field], newItem],
        }));
    };

    const handleRemoveItem = (field, index) => {
        setProductData(prevData => {
            const current = prevData[field];

            // sécurité
            if (!Array.isArray(current)) {
                console.error(`Field "${field}" is not an array`, current);
                return prevData;
            }

            const updatedField = current.filter((_, i) => i !== index);

            return {
                ...prevData,
                [field]: updatedField,
            };
        });

        // previewUrls est lié aux PHOTOS
        if (field === "photos") {
            setPreviewUrls(prev => prev.filter((_, i) => i !== index));
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const imageUrl = URL.createObjectURL(file);

        // Preview UI
        setPreviewUrls(prev => [...prev, imageUrl]);

        // Stockage API (LARAVEL)
        handleAddItem("photos", { image: file }); // ✅ image, PAS image_url
    };

    useEffect(() => {
        generateVariants();
    }, [selectedOptions, selectedAttributeVariants]);


    /* =======================
       SUBMIT
    ======================= */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSavingErrors({});

        try {
            const formData = new FormData();

            /* ================= BASE ================= */
            formData.append("subcategory_id", productData.subcategory_id);
            if (productData.brand_id) {
                formData.append("brand_id", productData.brand_id);
            }
            formData.append("name", productData.name);
            formData.append("description", productData.description);

            /* ================= COMMISSION ================= */
            if (productData.company_rate && productData.agent_rate) {
                formData.append("company_rate", productData.company_rate);
                formData.append("agent_rate", productData.agent_rate);
            }

            /* ================= PHOTOS ================= */
            (productData.photos ?? []).forEach((photo, i) => {
                if (photo?.image) {
                    formData.append(`photos[${i}][image]`, photo.image);
                }
            });

            /* ================= PRICES ================= */
            (productPriceRow ?? []).forEach((price, i) => {
                formData.append(`prices[${i}][label]`, price.label || "Default");
                formData.append(`prices[${i}][price]`, price.price ?? 0);
                formData.append(`prices[${i}][quantity]`, price.quantity ?? 1);
                formData.append(`prices[${i}][unit]`, price.unit || "pcs");
                formData.append(`prices[${i}][is_default]`, price.is_default ? "1" : "0");
            });

            /* ================= ATTRIBUTES ================= */
            (attributeRows ?? []).forEach((row, index) => {
                formData.append(`attributes[${index}][attribute_id]`, row.attribute_id);

                if (row.value !== undefined && row.value !== null && row.value !== "") {
                    formData.append(`attributes[${index}][value]`, row.value);
                }
                if (row.numeric_value !== undefined && row.numeric_value !== null) {
                    formData.append(`attributes[${index}][numeric_value]`, row.numeric_value);
                }
                if (row.display_value !== undefined && row.display_value !== null) {
                    formData.append(`attributes[${index}][display_value]`, row.display_value);
                }
            });

            /* ================= VARIANTS ================= */
            (generatedVariants ?? []).forEach((variant, i) => {
                formData.append(`variants[${i}][sku]`, variant.sku || "");
                formData.append(`variants[${i}][stock]`, variant.stock ?? 0);

                (variant.attributes ?? []).forEach((attr, j) => {
                    formData.append(
                        `variants[${i}][attributes][${j}][attribute_id]`,
                        attr.attributeId
                    );
                    formData.append(
                        `variants[${i}][attributes][${j}][option_id]`,
                        attr.optionId ?? ""
                    );
                });
            });

            /* ================= DEBUG FORM DATA ================= */
            // for (let [key, value] of formData.entries()) {
            //     console.log(key, value);
            // }

            /* ================= ENVOI ================= */
            await api.post("/products", formData);

            alert("Produit ajouté avec succès 🎉");
        } catch (err) {
            if (err.response?.data?.data) {
                setSavingErrors(err.response.data.data);
            }
            console.error("Erreur API:", err.response?.data || err.message);
        } finally {
            setLoading(false);
        }
    };


    return (
        <>
            <div className="page-header">
                <div className="add-item d-flex">
                    <div className="page-title">
                        <h4 className="fw-bold">Create Product</h4>
                        <h6>Create new product</h6>
                    </div>
                </div>
                <ul className="table-top-head">
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Refresh">
                            <i className="ti ti-refresh"></i>
                        </a>
                    </li>
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Collapse" id="collapse-header">
                            <i className="ti ti-chevron-up"></i>
                        </a>
                    </li>
                </ul>
                <div className="page-btn mt-0">
                    <a href="" className="btn btn-secondary">
                        <i data-feather="arrow-left" className="me-2"></i>Back to Product
                    </a>
                </div>
            </div>

            <form className="add-product-form" onSubmit={handleSubmit}>
                <div className="add-product">
                    <div className="accordions-items-seperate" id="accordionSpacingExample">
                        <div className="accordion-item border mb-4">
                            <h2 className="accordion-header" id="headingSpacingOne">
                                <div className="accordion-button collapsed bg-white" data-bs-toggle="collapse" data-bs-target="#SpacingOne" aria-expanded="true" aria-controls="SpacingOne">
                                    <div className="d-flex align-items-center justify-content-between flex-fill">
                                        <h5 className="d-flex align-items-center"><i data-feather="info" className="text-primary me-2"></i><span>Product Information</span></h5>
                                    </div>
                                </div>
                            </h2>
                            <div id="SpacingOne" className="accordion-collapse collapse show" aria-labelledby="headingSpacingOne">
                                <div className="accordion-body border-top">
                                    <div className="row">
                                        <div className="col-sm-6 col-12">
                                            <div className="mb-3">
                                                <label className="form-label">Product Name<span className="text-danger ms-1">*</span></label>
                                                <input
                                                    type="text"
                                                    className={`form-control ${savingErrors.name ? "is-invalid" : ""}`}
                                                    name="name"
                                                    value={productData.name}
                                                    onChange={handleInputChange}
                                                />
                                                {savingErrors.name && (
                                                    <div className="invalid-feedback">{savingErrors.name[0]}</div>
                                                )}

                                            </div>
                                        </div>
                                        <div className="col-sm-6 col-12">
                                            <div className="mb-3">
                                                <label className="form-label">Category<span className="text-danger ms-1">*</span></label>
                                                <Select
                                                    options={categories}
                                                    value={selectedCategory}
                                                    onChange={setSelectedCategory}
                                                    styles={reactSelectStyles}
                                                    placeholder="Select..."
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-sm-6 col-12">
                                            <div className="mb-3">
                                                <label className="form-label">Sub Category<span className="text-danger ms-1">*</span></label>
                                                <Select
                                                    name="subcategory_id"
                                                    options={subcategories}
                                                    value={selectedSubCategory}
                                                    onChange={handleSelectChange}
                                                    styles={reactSelectStyles}
                                                    placeholder="Select..."
                                                    isDisabled={!selectedCategory}
                                                />

                                                {savingErrors.subcategory_id && (
                                                    <div className="text-danger fs-12">
                                                        {savingErrors.subcategory_id[0]}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="col-sm-6 col-12">
                                            <div className="mb-3">
                                                <label className="form-label">Brand</label>
                                                <Select
                                                    name="brand_id"
                                                    options={brands}
                                                    value={brands.find(
                                                        opt => opt.value === productData.brand_id
                                                    )}
                                                    onChange={handleSelectChange}
                                                    styles={reactSelectStyles}
                                                    placeholder="Select..."
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-sm-6 col-12">
                                            <div className="mb-3">
                                                <label className="form-label">Company commission rate</label>
                                                <input
                                                    name="company_rate"
                                                    placeholder="Company commission rate"
                                                    type="number"
                                                    className="form-control"
                                                    value={productData.company_rate}
                                                    onChange={handleInputChange}/>

                                            </div>
                                        </div>
                                        <div className="col-sm-6 col-12">
                                            <div className="mb-3">
                                                <label className="form-label">Agent commission rate</label>
                                                <input
                                                    placeholder="Agent commission rate"
                                                    name="agent_rate"
                                                    type="number"
                                                    className="form-control"
                                                    value={productData.agent_rate}
                                                    onChange={handleInputChange}/>

                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-12">
                                        <div className="summer-description-box">
                                            <label className="form-label">Description</label>
                                            <div ref={editorRef} style={{ height: "200px" }} />
                                            {savingErrors.description && (
                                                <div className="text-danger fs-12">{savingErrors.description[0]}</div>
                                            )}
                                            <p className="fs-14 mt-1">Maximum 60 Words</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/*CARACTERISTIQUES*/}
                        <div className="accordion-item border mb-4">
                            <h2 className="accordion-header" id="headingSpacingTwo">
                                <div
                                    className="accordion-button collapsed bg-white"
                                    data-bs-toggle="collapse"
                                    data-bs-target="#SpacingTwo"
                                    aria-expanded="true"
                                    aria-controls="SpacingTwo">
                                    <div className="d-flex align-items-center justify-content-between flex-fill">
                                        <h5 className="d-flex align-items-center">
                                            <i data-feather="life-buoy" className="text-primary me-2"></i>
                                            <span>Pricing & Stocks</span>
                                        </h5>
                                    </div>
                                </div>
                            </h2>
                            <div
                                id="SpacingTwo"
                                className="accordion-collapse collapse show"
                                aria-labelledby="headingSpacingTwo">
                                <div className="accordion-body border-top">
                                    <div className="tab-content" id="pills-tabContent">
                                        <div
                                            className="tab-pane fade show active"
                                            id="pills-profile"
                                            role="tabpanel"
                                            aria-labelledby="pills-profile-tab">

                                            <div className="row select-color-add">
                                                <div className="col-lg-12 col-sm-12 col-12">
                                                    <div className="mb-3">

                                                        {attributeRows.map((row, index) => (
                                                            <div className="row" key={index} style={{ marginBottom: "15px" }}>

                                                                {/* Attribute name (readonly) */}
                                                                <div className="col-lg-6 col-sm-6 col-6">
                                                                    <label>Attribute</label>
                                                                    <input
                                                                        type="text"
                                                                        className="form-control"
                                                                        value={row.name}
                                                                        disabled
                                                                    />
                                                                </div>

                                                                {/* Attribute value */}
                                                                <div className="col-lg-6 col-sm-6 col-6">
                                                                    <label>Value</label>

                                                                    {/* SELECT si options existent */}
                                                                    {row.options.length > 0 ? (
                                                                        <Select
                                                                            options={row.options.map(opt => ({
                                                                                value: opt.value,
                                                                                label: opt.label,
                                                                            }))}
                                                                            value={
                                                                                row.options
                                                                                    .map(opt => ({
                                                                                        value: opt.value,
                                                                                        label: opt.label,
                                                                                    }))
                                                                                    .find(opt => opt.value === row.value) || null
                                                                            }
                                                                            onChange={(selected) => {
                                                                                const rows = [...attributeRows];
                                                                                rows[index].value = selected.value;
                                                                                setAttributeRows(rows);
                                                                            }}
                                                                            styles={reactSelectStyles}
                                                                            placeholder="Select..."
                                                                            menuPosition="fixed"
                                                                        />

                                                                    ) : (
                                                                        /* INPUT si options vides */
                                                                        <input
                                                                            type={["number", "decimal"].includes(row.type) ? "number" : "text"}
                                                                            className={`form-control ${
                                                                                savingErrors?.[`attributes.${index}.value`] ? "is-invalid" : ""
                                                                            }`}
                                                                            placeholder="Enter value"
                                                                            value={row.value}
                                                                            onChange={(e) => {
                                                                                const rows = [...attributeRows];
                                                                                rows[index].value = e.target.value;
                                                                                setAttributeRows(rows);
                                                                            }}
                                                                        />
                                                                    )}

                                                                    {savingErrors?.[`attributes.${index}.value`] && (
                                                                        <div className="invalid-feedback d-block">
                                                                            {savingErrors[`attributes.${index}.value`][0]}
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        ))}

                                                    </div>

                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/*PRICING*/}
                        <div className="accordion-item border mb-4">
                            <h2 className="accordion-header" id="headingSpacingThree">
                                <div
                                    className="accordion-button collapsed bg-white"
                                    data-bs-toggle="collapse"
                                    data-bs-target="#SpacingThree"
                                    aria-expanded="true"
                                    aria-controls="SpacingThree">
                                    <div className="d-flex align-items-center justify-content-between flex-fill">
                                        <h5 className="d-flex align-items-center">
                                            <i data-feather="life-buoy" className="text-primary me-2"></i>
                                            <span>Pricing & Stocks</span>
                                        </h5>
                                    </div>
                                </div>
                            </h2>
                            <div
                                id="SpacingThree"
                                className="accordion-collapse collapse show"
                                aria-labelledby="headingSpacingThree">
                                <div className="accordion-body border-top">
                                    <div className="tab-content" id="pills-tabContent">
                                        <div
                                            className="tab-pane fade show active"
                                            id="pills-profile"
                                            role="tabpanel"
                                            aria-labelledby="pills-profile-tab">

                                            <div className="row select-color-add">
                                                <div className="col-lg-12 col-sm-12 col-12">
                                                    <div className="mb-3">
                                                        {productPriceRow.map((row, index) => (
                                                            <div className="row select-color-add" key={index}>

                                                                <div className="col-lg-12 col-sm-12 col-12">
                                                                    <div className="mb-3">
                                                                        <div className="row">
                                                                            <div className="col-lg-3 col-sm-3 col-3">
                                                                                <label style={{marginBottom:"5px"}}>Attribute label</label>
                                                                                <input
                                                                                    type="text"
                                                                                    className={`form-control ${
                                                                                        savingErrors[`prices.${index}.label`] ? "is-invalid" : ""
                                                                                    }`}
                                                                                    placeholder="Label"
                                                                                    value={row.label}
                                                                                    onChange={e => handleProductPricesChange(index, 'label', e.target.value)}
                                                                                />
                                                                                {savingErrors[`prices.${index}.label`] && (
                                                                                    <div className="invalid-feedback d-block">
                                                                                        {savingErrors[`prices.${index}.label`][0]}
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                            <div className="col-lg-3 col-sm-3 col-3">
                                                                                <label style={{marginBottom:"5px"}}>Attribute value</label>
                                                                                <input
                                                                                    type="number"
                                                                                    className={`form-control ${
                                                                                        savingErrors[`prices.${index}.price`] ? "is-invalid" : ""
                                                                                    }`}
                                                                                    placeholder="Prix"
                                                                                    value={row.price}
                                                                                    onChange={e => handleProductPricesChange(index, 'price', e.target.value)}
                                                                                />
                                                                                {savingErrors[`prices.${index}.price`] && (
                                                                                    <div className="invalid-feedback d-block">
                                                                                        {savingErrors[`prices.${index}.price`][0]}
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                            <div className="col-lg-2 col-sm-2 col-2">
                                                                                <label style={{marginBottom:"5px"}}>Attribute value</label>
                                                                                <input
                                                                                    type="number"
                                                                                    className={`form-control ${
                                                                                        savingErrors[`prices.${index}.quantity`] ? "is-invalid" : ""
                                                                                    }`}
                                                                                    placeholder="Quantité"
                                                                                    value={row.quantity}
                                                                                    onChange={e => handleProductPricesChange(index, 'quantity', e.target.value)}
                                                                                />
                                                                                {savingErrors[`prices.${index}.quantity`] && (
                                                                                    <div className="invalid-feedback d-block">
                                                                                        {savingErrors[`prices.${index}.quantity`][0]}
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                            <div className="col-lg-2 col-sm-2 col-2">
                                                                                <label style={{marginBottom:"5px"}}>Attribute value</label>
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
                                                                                        checked={row.is_default}
                                                                                        onChange={e => handleProductPricesChange(index, 'is_default', e.target.checked)}
                                                                                        style={{ margin: 0 }} // supprime les marges bootstrap par défaut
                                                                                    />
                                                                                    <label
                                                                                        className="form-check-label"
                                                                                        htmlFor="switch-lg"
                                                                                        style={{ marginLeft: '8px' }} // petit espace entre checkbox et label
                                                                                    >
                                                                                        Active
                                                                                    </label>
                                                                                </div>
                                                                            </div>
                                                                            {index !== 0 && (
                                                                                <div className="col-lg-2 col-sm-2 col-2 ps-0">
                                                                                    <label></label>
                                                                                    <div className="add-icon tab" style={{marginTop:"5px"}}>
                                                                                        <button
                                                                                            onClick={() => removeProductPricesRow(index)}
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
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))}

                                                    </div>
                                                    <div className="mb-3">
                                                        <button
                                                            onClick={addProductPricesRow}
                                                            type="button"
                                                            className="btn btn-primary">
                                                            <PlusCircle size={16} /> Nouveau
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/*PHOTOS*/}
                        <div className="accordion-item border mb-4">
                            <h2 className="accordion-header" id="headingSpacingThree">
                                <div className="accordion-button collapsed bg-white" data-bs-toggle="collapse" data-bs-target="#SpacingThree" aria-expanded="true" aria-controls="SpacingThree">
                                    <div className="d-flex align-items-center justify-content-between flex-fill">
                                        <h5 className="d-flex align-items-center">
                                            <i data-feather="image" className="text-primary me-2"></i>
                                            <span>Images</span>
                                        </h5>
                                    </div>
                                </div>
                            </h2>
                            <div id="SpacingThree" className="accordion-collapse collapse show" aria-labelledby="headingSpacingThree">
                                <div className="accordion-body border-top">
                                    <div className="text-editor add-list add">
                                        <div className="col-lg-12">
                                            <div className="add-choosen">
                                                <div className="mb-3">
                                                    <div className="image-upload image-upload-two">
                                                        <input type="file" accept="image/*" onChange={handleImageChange}/>
                                                            <div className="image-uploads">
                                                                <PlusCircle size={16} />
                                                                <h4>Add Images</h4>
                                                            </div>
                                                    </div>
                                                    {savingErrors.photos && (
                                                        <div className="text-danger fs-12 mt-1">{savingErrors.photos[0]}</div>
                                                    )}

                                                </div>
                                                {previewUrls.map((url, index) => (
                                                    <div className="phone-img" key={index} >
                                                        <figure className="figure">
                                                            <div>
                                                                <img src={url} alt={`Preview ${index}`} />
                                                                <a onClick={() => handleRemoveItem("photos", index)}>
                                                                    <X size={32} />
                                                                </a>
                                                            </div>
                                                            {/* Erreur Laravel */}
                                                            {savingErrors[`photos.${index}.image`] && (
                                                                <figcaption  className="figure-caption" style={{color: '#dc3545'}}>
                                                                  {savingErrors[`photos.${index}.image`][0]}
                                                                </figcaption>
                                                            )}

                                                        </figure>

                                                    </div>
                                                ))}

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/*VARIANT*/}
                        <div className="accordion-item border mb-4">
                            <h2 className="accordion-header" id="headingSpacingFour">
                                <div className="accordion-button collapsed bg-white" data-bs-toggle="collapse" data-bs-target="#SpacingFour" aria-expanded="true" aria-controls="SpacingFour">
                                    <div className="d-flex align-items-center justify-content-between flex-fill">
                                        <h5 className="d-flex align-items-center">
                                            <i data-feather="list" className="text-primary me-2"></i>
                                            <span>Pricing & Stocks</span>
                                        </h5>
                                    </div>
                                </div>
                            </h2>
                            <div id="SpacingFour" className="accordion-collapse collapse show" aria-labelledby="headingSpacingFour">
                                <div className="accordion-body border-top">
                                    <div className="tab-content" id="pills-tabContent">
                                        <div className="tab-pane fade show active" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab">
                                            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-3" style={{ padding: "1rem 16px 1.25rem" }}>

                                                {attributeVariantRows.map(attribute => (
                                                    <div className="col" key={attribute.attribute_id}>
                                                        <div className="border border-primary p-3" style={{border: '1px solid #FE9F43',borderRadius: '4px'}}>
                                                            <div className="mb-3">
                                                                <div className="form-check form-check-md d-flex align-items-center">
                                                                    <input
                                                                        className="form-check-input"
                                                                        type="checkbox"
                                                                        id={`attribute-${attribute.attribute_id}`}
                                                                        checked={!!selectedAttributeVariants[attribute.attribute_id]}
                                                                        onChange={() =>
                                                                            setSelectedAttributeVariants(prev => ({
                                                                                ...prev,
                                                                                [attribute.attribute_id]:
                                                                                    !prev[attribute.attribute_id],
                                                                            }))
                                                                        }
                                                                    />
                                                                    <label
                                                                        className="form-check-label"
                                                                        htmlFor={`attribute-${attribute.attribute_id}`}
                                                                    >
                                                                        {attribute.name}
                                                                    </label>
                                                                </div>
                                                                <div className="col-xxl-12 col-lg-12 col-md-12 col-sm-12 mx-0 mx-sm-4">
                                                                    {attribute.options.map(option => (
                                                                        <div className="form-check" key={option.id}>
                                                                            <input
                                                                                className="form-check-input"
                                                                                type="checkbox"
                                                                                id={`option-${attribute.attribute_id}-${option.id}`}
                                                                                disabled={!selectedAttributeVariants[attribute.attribute_id]}
                                                                                checked={
                                                                                    selectedOptions[attribute.attribute_id]?.includes(option.id) || false
                                                                                }
                                                                                onChange={() =>
                                                                                    toggleOption(attribute.attribute_id, option.id)
                                                                                }
                                                                            />
                                                                            <label
                                                                                className="form-check-label"
                                                                                htmlFor={`option-${attribute.attribute_id}-${option.id}`}
                                                                            >
                                                                                {option.label}
                                                                            </label>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}

                                            </div>
                                            <div className="row">
                                                {generatedVariants.length > 0 && (
                                                    <div className="mt-4">
                                                        <h5 className="fw-bold">Variantes générées</h5>

                                                        <div className="table-responsive">
                                                            <table className="table table-bordered align-middle">
                                                                <thead className="table-light">
                                                                <tr>
                                                                    {generatedVariants[0].attributes.map(attr => (
                                                                        <th key={attr.attributeId}>{attr.attributeName}</th>
                                                                    ))}
                                                                    <th>SKU</th>
                                                                    <th>Stock</th>
                                                                    <th>Actif</th>
                                                                </tr>
                                                                </thead>
                                                                <tbody>
                                                                {generatedVariants.map((variant, index) => (
                                                                    <tr key={variant.id}>
                                                                        {variant.attributes.map(attr => (
                                                                            <td key={attr.optionId}>{attr.optionLabel}</td>
                                                                        ))}

                                                                        <td>
                                                                            <input
                                                                                type="text"
                                                                                className={`form-control ${
                                                                                    savingErrors[`variants.${index}.sku`] ? "is-invalid" : ""
                                                                                }`}
                                                                                value={variant.sku || ""}
                                                                                onChange={e => {
                                                                                    const copy = [...generatedVariants];
                                                                                    copy[index].sku = e.target.value;
                                                                                    setGeneratedVariants(copy);
                                                                                }}
                                                                            />
                                                                            {savingErrors[`variants.${index}.sku`] && (
                                                                                <div className="invalid-feedback d-block">
                                                                                    {savingErrors[`variants.${index}.sku`][0]}
                                                                                </div>
                                                                            )}
                                                                        </td>

                                                                        <td>
                                                                            <input
                                                                                type="number"
                                                                                className={`form-control ${
                                                                                    savingErrors[`variants.${index}.stock`] ? "is-invalid" : ""
                                                                                }`}
                                                                                value={variant.stock}
                                                                                onChange={e => {
                                                                                    const copy = [...generatedVariants];
                                                                                    copy[index].stock = e.target.value;
                                                                                    setGeneratedVariants(copy);
                                                                                }}
                                                                            />
                                                                            {savingErrors[`variants.${index}.stock`] && (
                                                                                <div className="invalid-feedback d-block">
                                                                                    {savingErrors[`variants.${index}.stock`][0]}
                                                                                </div>
                                                                            )}

                                                                        </td>

                                                                        <td className="text-center">
                                                                            <input
                                                                                type="checkbox"
                                                                                checked={variant.active}
                                                                                onChange={e => {
                                                                                    const copy = [...generatedVariants];
                                                                                    copy[index].active = e.target.checked;
                                                                                    setGeneratedVariants(copy);
                                                                                }}
                                                                            />
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
                <div className="col-lg-12">
                    <div className="d-flex align-items-center justify-content-end mb-4">
                        <button type="button" className="btn btn-secondary me-2">Cancel</button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}>
                            {loading ? "Adding..." : "Add Product"}
                        </button>

                    </div>
                </div>
            </form>
        </>
    );
}

export default ProductAdd;
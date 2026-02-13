import React, {useEffect, useRef, useState} from 'react';
import api from "../api/api.jsx";
import {useNavigate, useParams} from "react-router-dom";
import Select from "react-select";
import reactSelectStyles from "../styles/reactSelectStyles.jsx";
import {PlusCircle, Trash2, X} from "react-feather";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import SkeletonInput from "../components/skeletons/SkeletonInput.jsx";
import SkeletonSelect from "../components/skeletons/SkeletonSelect.jsx";
import VariantSkeleton from "../components/skeletons/VariantSkeleton.jsx";
import AttributeSkeletonRow from "../components/skeletons/AttributeSkeletonRow.jsx";

function ProductEdit() {

    const navigate = useNavigate();
    const { id } = useParams();
    const editorRef = useRef(null);
    const quillInstance = useRef(null);

    /* =======================
       STATES
    ======================= */
    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [caracteristics, setCaracteristics] = useState([]);

    const [selectedCategory, setSelectedCategory] = useState(null);
    const [savingErrors, setSavingErrors] = useState({});
    const [loading, setLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);


    const [existingPhotos, setExistingPhotos] = useState([]);
    const [newPhotos, setNewPhotos] = useState([]);
    const [previewUrls, setPreviewUrls] = useState([]);
    const [originalExistingPhotos, setOriginalExistingPhotos] = useState([]);


    const [attributeRows, setAttributeRows] = useState([
        { characteristic: null, value: "" }
    ]);

    const [productData, setProductData] = useState({
        subcategory_id: "",
        brand_id: "",
        name: "",
        description: "",
        company_rate: "",
        agent_rate: "",
        photos: [],        // nouvelles photos
        variants: [],      // variants existants + nouveaux
        attributes: []
    });

    /* =======================
       Quill (description)
    ======================= */
    useEffect(() => {
        if (!loading && editorRef.current && !quillInstance.current) {
            quillInstance.current = new Quill(editorRef.current, {
                theme: "snow",
                placeholder: "Write product description..."
            });

            quillInstance.current.on("text-change", () => {
                const html = quillInstance.current.root.innerHTML;
                setProductData(prev => ({
                    ...prev,
                    description: normalizeQuillValue(html)
                }));
            });
        }
    }, [loading]); // <- dépendance sur loading


    /* =======================
       FETCH DATA categories, brands, attributes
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

    // ---------------- FETCH PRODUCT ----------------
    useEffect(() => {
        if (!caracteristics.length) return;

        const fetchProduct = async () => {
            setLoading(true);
            const res = await api.get(`/products/${id}`);
            const p = res.data.data;

            console.log(p);

            // ===== CATEGORY =====
            setSelectedCategory({
                value: p.category_id,
                label: p.category_name
            });

            // ===== SUBCATEGORIES =====
            const subs = await api.get(`/categories/subcategories/${p.category_id}`);
            setSubcategories(
                subs.data.data.map(s => ({
                    value: s.id,
                    label: s.name
                }))
            );

            // ===== PRODUCT DATA =====
            setProductData({
                subcategory_id: p.subcategory_id ?? "",
                brand_id: p.brand_id ?? "",
                name: p.name ?? "",
                description: p.description ?? "",
                company_rate: p.company_rate ?? "",
                agent_rate: p.agent_rate ?? "",
                photos: [], // nouvelles photos seulement
                variants: p.variants.map(v => ({
                    id: v.id,
                    name: v.name,
                    sku: v.sku,
                    price: v.price,
                    stock: v.stock,
                    weight: v.weight,
                    volumetric_weight: v.volumetric_weight
                })),
                attributes: []
            });

            // ===== DESCRIPTION (QUILL) =====
            if (quillInstance.current) {
                quillInstance.current.root.innerHTML = p.description ?? "";
            }

            // ===== ATTRIBUTES → UI =====
            setAttributeRows(
                p.attributes.map(a => ({
                    characteristic: caracteristics.find(c => c.value === a.attribute_id),
                    value: a.value
                }))
            );

            // ===== PHOTOS EXISTANTES (FORMAT UI) =====
            // ✅ PHOTOS (CORRECT)
            setExistingPhotos(
                p.photos.map(photo => ({
                    id: photo.id,
                    url: photo.photo_url
                }))
            );
            setOriginalExistingPhotos(p.photos.map(p => ({
                id: p.id,
                url: p.photo_url
            })));

            setPreviewUrls([]); // 🔥 PAS DE PHOTOS EXISTANTES ICI
            setNewPhotos([]);
            setLoading(false);
        };

        fetchProduct();
    }, [id, caracteristics]);



    const buildAttributesPayload = () =>
        attributeRows
            .filter(r => r.characteristic || r.value)
            .map(r => ({
                attribute_id: r.characteristic?.value || "",
                value: r.value || ""
            }));

    const handleVariantChange = (index, field, value) => {
        setProductData(prev => {
            const variants = [...prev.variants];
            variants[index][field] = value;
            return { ...prev, variants };
        });
    };

    const addVariant = () => {
        setProductData(prev => ({
            ...prev,
            variants: [...prev.variants, {
                name: "", sku: "", price: "", stock: "", weight: "", volumetric_weight: ""
            }]
        }));
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Ajouter à la preview
        setPreviewUrls(prev => [...prev, URL.createObjectURL(file)]);

        // Ajouter au state des nouvelles photos à envoyer
        setNewPhotos(prev => [...prev, file]);
    };

    const normalizeQuillValue = (html) => {
        if (!html) return "";

        // Supprime balises + espaces
        const text = html
            .replace(/&nbsp;/g, "")
            .replace(/<br\s*\/?>/gi, "")
            .replace(/<\/?p>/gi, "")
            .trim();

        return text === "" ? "" : html;
    };



    const removeExistingPhoto = (photoId) => {
        setExistingPhotos(prev => prev.filter(p => p.id !== photoId));
    };

    const deletedPhotoIds = originalExistingPhotos
        .filter(p => !existingPhotos.some(ep => ep.id === p.id))
        .map(p => p.id);



    const removeNewPhoto = (index) => {
        setNewPhotos(prev => prev.filter((_, i) => i !== index));
        setPreviewUrls(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsUpdating(true);
        setSavingErrors({});

        try {
            const formData = new FormData();

            // spoof PUT
            formData.append("_method", "PUT");

            // champs simples
            formData.append("subcategory_id", productData.subcategory_id);
            formData.append("brand_id", productData.brand_id);
            formData.append("name", productData.name);
            formData.append("description", productData.description);
            formData.append("company_rate", productData.company_rate || "");
            formData.append("agent_rate", productData.agent_rate || "");

            // variants
            productData.variants.forEach((v, i) => {
                Object.keys(v).forEach(key => {
                    if (v[key] !== null && v[key] !== undefined) {
                        formData.append(`variants[${i}][${key}]`, v[key]);
                    }
                });
            });

            // attributes
            buildAttributesPayload().forEach((a, i) => {
                formData.append(`attributes[${i}][attribute_id]`, a.attribute_id);
                formData.append(`attributes[${i}][value]`, a.value);
            });

            // nouvelles photos
            newPhotos.forEach((file, i) => {
                formData.append(`new_photos[${i}][image]`, file);
            });

            // photos supprimées
            deletedPhotoIds.forEach((id, i) => {
                formData.append(`remove_photo_ids[${i}]`, id);
            });

            await api.post(`/products/${id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            alert("Produit édité avec succès 🎉");
        } catch (err) {
            if (err.response?.data?.data) {
                setSavingErrors(err.response?.data?.data || {});
                console.log(err.response?.data?.data);
            }
        } finally {
            setIsUpdating(false);
        }
    };



    return (
        <>
            <div className="page-header">
                <div className="add-item d-flex">
                    <div className="page-title">
                        <h4 className="fw-bold">Edit Product</h4>
                        <h6>Edit Your product</h6>
                    </div>
                </div>
                <ul className="table-top-head">
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Refresh"><i className="ti ti-refresh"></i></a>
                    </li>
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Collapse" id="collapse-header"><i className="ti ti-chevron-up"></i></a>
                    </li>
                </ul>
                <div className="page-btn mt-0">
                    <a href="" className="btn btn-secondary">
                        <i data-feather="arrow-left" className="me-2"></i>Back to Product
                    </a>
                </div>
            </div>

            <form className="add-product-form" onSubmit={handleSubmit} >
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
                                                {loading ? (
                                                    <SkeletonInput />
                                                ) : (
                                                    <>
                                                        <input
                                                            type="text"
                                                            name="name"
                                                            className={`form-control ${savingErrors.name ? "is-invalid" : ""}`}
                                                            value={productData.name}
                                                            onChange={e =>
                                                                setProductData({ ...productData, name: e.target.value })
                                                            }
                                                        />
                                                        {savingErrors.name && (
                                                            <div className="invalid-feedback">{savingErrors.name[0]}</div>
                                                        )}
                                                    </>
                                                )}


                                            </div>
                                        </div>
                                        <div className="col-sm-6 col-12">
                                            <div className="mb-3">
                                                <label className="form-label">Category<span className="text-danger ms-1">*</span></label>
                                                {loading ? (
                                                    <SkeletonSelect />
                                                ) : (
                                                    <Select
                                                        options={categories}
                                                        value={selectedCategory}
                                                        onChange={setSelectedCategory}
                                                        styles={reactSelectStyles}
                                                    />
                                                )}

                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-sm-6 col-12">
                                            <div className="mb-3">
                                                <label className="form-label">Sub Category<span className="text-danger ms-1">*</span></label>
                                                {loading ? (
                                                    <SkeletonSelect />
                                                ) : (
                                                    <>
                                                        <Select
                                                            options={subcategories}
                                                            value={subcategories.find(
                                                                s => s.value === productData.subcategory_id
                                                            )}
                                                            onChange={opt =>
                                                                setProductData({
                                                                    ...productData,
                                                                    subcategory_id: opt.value
                                                                })
                                                            }
                                                            styles={reactSelectStyles}
                                                        />
                                                        {savingErrors.subcategory_id && (
                                                            <div className="text-danger fs-12">
                                                                {savingErrors.subcategory_id[0]}
                                                            </div>
                                                        )}
                                                    </>
                                                )}

                                            </div>
                                        </div>
                                        <div className="col-sm-6 col-12">
                                            <div className="mb-3">
                                                <label className="form-label">Brand</label>
                                                {loading ? (
                                                    <SkeletonSelect />
                                                ) : (
                                                    <Select
                                                        options={brands}
                                                        value={brands.find(b => b.value === productData.brand_id)}
                                                        onChange={opt =>
                                                            setProductData({ ...productData, brand_id: opt.value })
                                                        }
                                                        styles={reactSelectStyles}
                                                    />
                                                )}

                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-sm-6 col-12">
                                            <div className="mb-3">
                                                <label className="form-label">Company commission rate</label>
                                                {loading ? (
                                                    <SkeletonInput />
                                                ) : (
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        value={productData.company_rate}
                                                        onChange={e =>
                                                            setProductData({
                                                                ...productData,
                                                                company_rate: e.target.value
                                                            })
                                                        }
                                                    />
                                                )}
                                            </div>
                                        </div>
                                        <div className="col-sm-6 col-12">
                                            <div className="mb-3">
                                                <label className="form-label">Agent commission rate</label>
                                                {loading ? (
                                                    <SkeletonInput />
                                                ) : (
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        value={productData.agent_rate}
                                                        onChange={e =>
                                                            setProductData({
                                                                ...productData,
                                                                agent_rate: e.target.value
                                                            })
                                                        }
                                                    />
                                                )}


                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-12">
                                        <div className="summer-description-box">
                                            <label className="form-label">Description</label>
                                            {loading ? (
                                                <SkeletonInput height={200} />
                                            ) : (
                                                <>
                                                    <div ref={editorRef} style={{ height: 200 }} />
                                                    {savingErrors.description && (
                                                        <div className="text-danger fs-12">
                                                            {savingErrors.description[0]}
                                                        </div>
                                                    )}
                                                    <p className="fs-14 mt-1">Maximum 60 Words</p>
                                                </>
                                            )}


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

                                                        {loading ? (
                                                            <>
                                                                <AttributeSkeletonRow />
                                                                <AttributeSkeletonRow />
                                                            </>
                                                        ) : (
                                                            <>
                                                                {attributeRows.map((row, index) => (
                                                                    <div className="row" key={index} style={{marginBottom:"15px"}}>
                                                                        <div className="col-lg-5 col-sm-5 col-5">
                                                                            <label>Attribute name</label>
                                                                            <Select
                                                                                options={caracteristics}
                                                                                value={row.characteristic}
                                                                                onChange={selected => {
                                                                                    const rows = [...attributeRows];
                                                                                    rows[index].characteristic = selected;
                                                                                    rows[index].value = "";
                                                                                    setAttributeRows(rows);
                                                                                }}
                                                                                styles={{
                                                                                    ...reactSelectStyles,
                                                                                    control: base => ({
                                                                                        ...base,
                                                                                        borderColor: savingErrors[`attributes.${index}.attribute_id`]
                                                                                            ? "#dc3545"
                                                                                            : base.borderColor
                                                                                    })
                                                                                }}
                                                                            />
                                                                            {savingErrors[`attributes.${index}.attribute_id`] && (
                                                                                <div className="invalid-feedback d-block">
                                                                                    {savingErrors[`attributes.${index}.attribute_id`][0]}
                                                                                </div>
                                                                            )}

                                                                        </div>
                                                                        <div className="col-lg-5 col-sm-5 col-5">
                                                                            <label>Attribute value</label>
                                                                            <input
                                                                                type={row.characteristic?.type === "number" ? "number" : "text"}
                                                                                className={`form-control ${
                                                                                    savingErrors[`attributes.${index}.value`] ? "is-invalid" : ""
                                                                                }`}
                                                                                value={row.value}
                                                                                onChange={e => {
                                                                                    const rows = [...attributeRows];
                                                                                    rows[index].value = e.target.value;
                                                                                    setAttributeRows(rows);
                                                                                }}
                                                                            />
                                                                            {savingErrors[`attributes.${index}.value`] && (
                                                                                <div className="invalid-feedback d-block">
                                                                                    {savingErrors[`attributes.${index}.value`][0]}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        {index !== 0 && (
                                                                            <div className="col-lg-2 col-sm-2 col-2 ps-0">
                                                                                <label></label>
                                                                                <div className="add-icon tab">
                                                                                    <button
                                                                                        onClick={() =>
                                                                                            setAttributeRows(attributeRows.filter((_, i) => i !== index))
                                                                                        }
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
                                                                ))}
                                                            </>
                                                        )}
                                                    </div>
                                                    <div className="mb-3">
                                                        {!loading && (
                                                            <button
                                                                onClick={() =>
                                                                    setAttributeRows([
                                                                        ...attributeRows,
                                                                        { characteristic: null, value: "" }
                                                                    ])
                                                                }
                                                                type="button"
                                                                className="btn btn-primary"
                                                            >
                                                                <PlusCircle size={16} /> Nouveau
                                                            </button>
                                                        )}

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
                                                {!loading && (
                                                    <div className="mb-3">
                                                        <div className="image-upload image-upload-two">
                                                            <input
                                                                type="file"
                                                                accept="image/*"
                                                                multiple
                                                                onChange={handlePhotoChange}
                                                            />
                                                            <div className="image-uploads">
                                                                <PlusCircle size={16} />
                                                                <h4>Add Images</h4>
                                                            </div>
                                                        </div>

                                                        {savingErrors.photos && (
                                                            <div className="text-danger fs-12 mt-1">
                                                                {savingErrors.photos[0]}
                                                            </div>
                                                        )}
                                                    </div>
                                                )}

                                                {loading ? (
                                                    <div className="d-flex gap-2">
                                                        {[1, 2, 3].map(i => (
                                                            <div key={i} className="placeholder-glow">
                                                                <span
                                                                    className="placeholder"
                                                                    style={{ width: 100, height: 100 }}
                                                                ></span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <>
                                                        {/* ===== EXISTING PHOTOS ===== */}
                                                        {existingPhotos.map(photo => (
                                                            <div className="phone-img" key={`existing-${photo.id}`}>
                                                                <figure className="figure">
                                                                    <div>
                                                                        <img src={photo.url} alt="Existing" />
                                                                        <a onClick={() => removeExistingPhoto(photo.id)}>
                                                                            <X size={32} />
                                                                        </a>
                                                                    </div>

                                                                    {savingErrors[`photos.${photo.id}.image`] && (
                                                                        <figcaption
                                                                            className="figure-caption"
                                                                            style={{ color: "#dc3545" }}
                                                                        >
                                                                            {savingErrors[`photos.${photo.id}.image`][0]}
                                                                        </figcaption>
                                                                    )}
                                                                </figure>
                                                            </div>
                                                        ))}

                                                        {/* ===== NEW PHOTOS ===== */}
                                                        {previewUrls.map((url, index) => (
                                                            <div className="phone-img" key={`new-${index}`}>
                                                                <figure className="figure">
                                                                    <div>
                                                                        <img src={url} alt="Preview" />
                                                                        <a onClick={() => removeNewPhoto(index)}>
                                                                            <X size={32} />
                                                                        </a>
                                                                    </div>
                                                                    {savingErrors[`new_photos.${index}.image`] && (
                                                                        <figcaption  className="figure-caption" style={{color: '#dc3545'}}>
                                                                            {savingErrors[`new_photos.${index}.image`][0]}
                                                                        </figcaption>
                                                                    )}
                                                                </figure>
                                                            </div>
                                                        ))}
                                                    </>
                                                )}
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/*PRICING*/}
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

                                            <div className="row select-color-add">
                                                <div className="col-lg-12 col-sm-12 col-12">
                                                    <div className="mb-3">
                                                        <label className="form-label">Variant Attribute <span className="text-danger ms-1">*</span></label>
                                                        {loading ? (
                                                            <>
                                                                <VariantSkeleton />
                                                                <VariantSkeleton />
                                                            </>
                                                        ) : (
                                                            <>
                                                                {productData.variants.map((variant, index) => (
                                                                    <div className="row" key={index} style={{marginBottom:"15px"}}>
                                                                        <div className="col-lg-3 col-sm-3 col-3">
                                                                            <label>Attribute value</label>
                                                                            <input
                                                                                className={`form-control ${
                                                                                    savingErrors?.[`variants.${index}.name`] ? "is-invalid" : ""
                                                                                }`}
                                                                                placeholder="Variant name"
                                                                                value={variant.name}
                                                                                onChange={e =>
                                                                                    handleVariantChange(index, "name", e.target.value)
                                                                                }
                                                                            />
                                                                            {savingErrors[`variants.${index}.name`] && (
                                                                                <div className="invalid-feedback">
                                                                                    {savingErrors[`variants.${index}.name`][0]}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        <div className="col-lg-2 col-sm-2 col-2">
                                                                            <label>Attribute value</label>
                                                                            <input
                                                                                type="number"
                                                                                className={`form-control ${
                                                                                    savingErrors?.[`variants.${index}.price`] ? "is-invalid" : ""
                                                                                }`}
                                                                                placeholder="Price"
                                                                                value={variant.price}
                                                                                onChange={e =>
                                                                                    handleVariantChange(index, "price", e.target.value)
                                                                                }
                                                                            />
                                                                            {savingErrors[`variants.${index}.price`] && (
                                                                                <div className="invalid-feedback">
                                                                                    {savingErrors[`variants.${index}.price`][0]}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        <div className="col-lg-2 col-sm-2 col-2">
                                                                            <label>Attribute value</label>
                                                                            <input
                                                                                type="number"
                                                                                className={`form-control ${
                                                                                    savingErrors?.[`variants.${index}.weight`] ? "is-invalid" : ""
                                                                                }`}
                                                                                placeholder="Weight"
                                                                                value={variant.weight}
                                                                                onChange={(e) =>
                                                                                    handleVariantChange(index, "weight", e.target.value)
                                                                                }
                                                                            />
                                                                            {savingErrors[`variants.${index}.weight`] && (
                                                                                <div className="invalid-feedback">
                                                                                    {savingErrors[`variants.${index}.weight`][0]}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        <div className="col-lg-2 col-sm-2 col-2">
                                                                            <label>Attribute value</label>
                                                                            <input
                                                                                type="number"
                                                                                className={`form-control ${
                                                                                    savingErrors?.[`variants.${index}.volumetric_weight`] ? "is-invalid" : ""
                                                                                }`}
                                                                                placeholder="Vol. weight"
                                                                                value={variant.volumetric_weight}
                                                                                onChange={e =>
                                                                                    handleVariantChange(index, "volumetric_weight", e.target.value)
                                                                                }
                                                                            />
                                                                            {savingErrors[`variants.${index}.volumetric_weight`] && (
                                                                                <div className="invalid-feedback">
                                                                                    {savingErrors[`variants.${index}.volumetric_weight`][0]}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        <div className="col-lg-2 col-sm-2 col-2">
                                                                            <label>Attribute value</label>
                                                                            <input
                                                                                className={`form-control ${
                                                                                    savingErrors?.[`variants.${index}.sku`] ? "is-invalid" : ""
                                                                                }`}
                                                                                placeholder="SKU"
                                                                                value={variant.sku}
                                                                                onChange={e =>
                                                                                    handleVariantChange(index, "sku", e.target.value)
                                                                                }
                                                                            />
                                                                            {savingErrors[`variants.${index}.sku`] && (
                                                                                <div className="invalid-feedback">
                                                                                    {savingErrors[`variants.${index}.sku`][0]}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        {index !== 0 && (
                                                                            <div className="col-lg-1 col-sm-1 col-1 d-flex align-items-end">

                                                                                <div className="add-icon tab">
                                                                                    <button
                                                                                        onClick={() =>
                                                                                            setProductData(prev => ({
                                                                                                ...prev,
                                                                                                variants: prev.variants.filter((_, i) => i !== index)
                                                                                            }))
                                                                                        }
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
                                                                ))}
                                                            </>
                                                        )}

                                                    </div>
                                                    <div className="mb-3">
                                                        {!loading && (
                                                            <button
                                                                onClick={addVariant}
                                                                type="button"
                                                                className="btn btn-primary">
                                                                <PlusCircle size={16} /> Nouveau
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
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
                            disabled={isUpdating}>
                            {isUpdating ? "Updating..." : "Update Product"}
                        </button>

                    </div>
                </div>
            </form>
        </>
    );
}

export default ProductEdit;
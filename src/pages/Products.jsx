import React, {useEffect, useState, useCallback} from 'react';
import api from "../api/api.jsx";
import {Edit, Eye} from "react-feather";
import Pagination from "../components/pagination/Pagination.jsx";
import ProductCardSkeleton from "../components/skeletons/ProductCardSkeleton.jsx";
import ImageWithSkeleton from "../components/skeletons/ImageWithSkeleton.jsx";
import {useNavigate} from "react-router-dom";
import ActivateDesableVariantModal from "../components/product/ActivateDesableVariantModal.jsx";

function Products() {

    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [selectedVariants, setSelectedVariants] = useState({});
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshKey, setRefreshKey] = useState(0); // Clé pour forcer le rafraîchissement
    // pagination + search
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(12);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");

    const fetchProducts = useCallback(async (page = 1, searchTerm = "") => {
        setLoading(true);
        try {
            const res = await api.get("/products/paginated", {
                params: {
                    page,
                    per_page: perPage,
                    search: searchTerm,
                },
            });

            console.log("Données reçues:", res.data.data.products);

            setProducts(res.data.data.products);
            setCurrentPage(res.data.data.pagination.current_page);
            setTotalPages(res.data.data.pagination.total_pages);

            // Réinitialiser complètement selectedVariants
            const initialVariants = {};
            res.data.data.products.forEach(product => {
                if (product.variants && product.variants.length > 0) {
                    initialVariants[product.id] = product.variants[0];
                }
            });
            setSelectedVariants(initialVariants);

        } catch (err) {
            console.error("Erreur fetch products:", err);
        } finally {
            setLoading(false);
        }
    }, [perPage]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts, refreshKey]); // Ajouter refreshKey comme dépendance

    const handleVariantChange = (productId, variantId, variants) => {
        const variant = variants.find(v => v.id === Number(variantId));
        setSelectedVariants(prev => ({
            ...prev,
            [productId]: variant
        }));
    };

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearch(value);
        fetchProducts(1, value);
    };

    const handlePageChange = (page) => {
        fetchProducts(page, search);
    };

    const handleVariantUpdate = useCallback((updatedVariant) => {
        console.log("Variante mise à jour reçue:", updatedVariant);

        // Solution 1: Forcer un nouveau fetch des données
        fetchProducts(currentPage, search);

        // Solution 2: Mettre à jour manuellement TOUS les états
        setProducts(prevProducts => {
            const newProducts = prevProducts.map(product => ({
                ...product,
                variants: product.variants.map(variant =>
                    variant.id === updatedVariant.id ? {...updatedVariant} : variant
                )
            }));
            return newProducts;
        });

        // Forcer la mise à jour de selectedVariants
        setSelectedVariants(prev => {
            const newState = {...prev};
            Object.keys(newState).forEach(productId => {
                if (newState[productId]?.id === updatedVariant.id) {
                    newState[productId] = {...updatedVariant}; // Nouvelle référence
                }
            });
            return newState;
        });

        // Forcer un re-render avec une clé de rafraîchissement
        setRefreshKey(prev => prev + 1);
    }, [currentPage, search, fetchProducts]);

    return (
        <>
            <div className="page-header">
                <div className="add-item d-flex">
                    <div className="page-title">
                        <h4 className="fw-bold">Category</h4>
                        <h6>Manage your categories</h6>
                    </div>
                </div>
                <ul className="table-top-head">
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Pdf"><img src="assets/img/pdf.svg" alt="img"/></a>
                    </li>
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Excel"><img src="assets/img/excel.svg" alt="img"/></a>
                    </li>
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Refresh"><i className="ti ti-refresh"></i></a>
                    </li>
                    <li>
                        <a data-bs-toggle="tooltip" data-bs-placement="top" title="Collapse" id="collapse-header"><i className="ti ti-chevron-up"></i></a>
                    </li>
                </ul>
                <div className="page-btn">
                    <a href="#" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#add-category">
                        <i className="ti ti-circle-plus me-1"></i>Add Category
                    </a>
                </div>
            </div>
            <div className="d-flex align-items-center flex-wrap mb-2">
                <div className="input-icon-start search-pos position-relative mb-2 me-3">
                    <span className="input-icon-addon">
                        <i className="ti ti-search"></i>
                    </span>
                    <input
                        value={search}
                        onChange={handleSearchChange}
                        type="text"
                        className="form-control"
                        placeholder="Search Product"/>
                </div>
            </div>

            <div className="pos-products">
                <div className="tabs_container">
                    <div className="tab_content active" data-tab="all">
                        <div className="row g-3" key={refreshKey}> {/* Key pour forcer le re-render */}
                            {loading ? (
                                <ProductCardSkeleton rows={5} />
                            ) : products.length === 0 ? (
                                <div className="col-12 d-flex justify-content-center align-items-center"
                                     style={{ minHeight: "400px" }}>
                                    <div className="text-center py-3">
                                        <img
                                            src="/assets/img/no-product.png"
                                            alt="Aucun produit"
                                            className="mb-3"
                                            style={{ width: "180px", height: "150px"}}
                                        />
                                        <h5 className="text-muted mb-2">Aucun produit disponible</h5>
                                        <p className="text-muted small">Aucun produit ne correspond à votre recherche.</p>
                                    </div>
                                </div>
                            ) : (
                                products.map((product) => {
                                    const variant = selectedVariants[product.id] ||
                                        (product.variants && product.variants.length > 0 ? product.variants[0] : null);

                                    if (!variant) {
                                        return null;
                                    }

                                    return (
                                        <div key={`${product.id}-${variant.id}-${refreshKey}`} className="col-sm-4 col-md-3 col-lg-4 col-xl-3 col-xxl-4">
                                            <div className="product-info card mb-0">
                                                <a
                                                    className="pro-img"
                                                    style={{
                                                        position: "relative",
                                                        width: "100%",
                                                        height: "100%",
                                                        aspectRatio: "1 / 1",
                                                        display: "block",
                                                        overflow: "hidden",
                                                        borderRadius: "4px",
                                                    }}>
                                                    <ImageWithSkeleton
                                                        src={product.main_photo ?? "assets/img/pos-product-01.png"}
                                                        alt={product.name}
                                                    />
                                                </a>

                                                <h6 className="cat-name">
                                                    <a href="javascript:void(0);">{product.subcategory_name}</a>
                                                </h6>

                                                <h6 className="product-name">
                                                    <a href="javascript:void(0);">{product.name}</a>
                                                </h6>

                                                <select
                                                    className="form-select form-select-sm product-variant-select"
                                                    value={variant.id}
                                                    onChange={(e) =>
                                                        handleVariantChange(
                                                            product.id,
                                                            e.target.value,
                                                            product.variants
                                                        )
                                                    }>
                                                    {product.variants.map(v => (
                                                        <option key={v.id} value={v.id}>
                                                            {v.name}
                                                        </option>
                                                    ))}
                                                </select>

                                                <div className="d-flex align-items-center justify-content-between price">
                                                    <p className="text-gray-9 mb-0">
                                                        {variant.price.toLocaleString()} FBu
                                                    </p>
                                                </div>

                                                <div
                                                    className="d-flex align-items-center justify-content-between price"
                                                    style={{ marginTop: "6px", paddingTop: "8px", borderTop: "1px dashed #E6EAED" }}
                                                >
                                                    <div className="qty-item m-0">
                                                        <div className="edit-delete-action-product">
                                                            <a
                                                                className="me-2 edit-icon p-2"
                                                                onClick={() => navigate(`/product-details/${product.id}`)}
                                                            >
                                                                <Eye size={14} className="action-eye" />
                                                            </a>
                                                            <a
                                                                className="me-2 p-2"
                                                                onClick={() => navigate(`/product-edit/${product.id}`)}
                                                            >
                                                                <Edit size={18} className="feather-edit" />
                                                            </a>
                                                            <a className="p-2">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={variant.active === 1}
                                                                    data-bs-toggle="modal"
                                                                    data-bs-target="#activate-desable-variant"
                                                                    style={{
                                                                        width: "16px",
                                                                        height: "16px",
                                                                        borderRadius: "0.25em",
                                                                        cursor: "pointer",
                                                                        accentColor: "#FE9F43",
                                                                        border: "1px solid #FE9F43",
                                                                        flexShrink: 0,
                                                                    }}
                                                                    onChange={() => {
                                                                        console.log("Sélection de variante:", variant);
                                                                        setSelectedVariant({...variant}); // Nouvelle référence
                                                                    }}
                                                                    readOnly // Pour éviter les warnings
                                                                />
                                                            </a>
                                                        </div>
                                                    </div>

                                                    <p className="text-gray-9 mb-0">
                                                        {variant.active === 1 ? (
                                                            <div className="badge badge-soft-success shadow-none badge-xs">
                                                                <i className="ti ti-point-filled me-1"></i>
                                                                Active
                                                            </div>
                                                        ) : (
                                                            <div className="badge badge-soft-danger badge-xs shadow-none">
                                                                <i className="ti ti-point-filled me-1"></i>
                                                                Inactive
                                                            </div>
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <br/>
            {products.length > 0 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            )}
            <br/>

            {/* MODAL */}
            <ActivateDesableVariantModal
                variant={selectedVariant}
                onVariantActivateDesactivate={handleVariantUpdate}
            />
        </>
    );
}

export default Products;
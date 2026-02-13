import React, {useEffect, useState} from 'react';
import SkeletonTableCell from "../components/skeletons/SkeletonTableCell.jsx";
import {useParams} from "react-router-dom";
import api from "../api/api.jsx";
import parse from "html-react-parser";
import Skeleton from "react-loading-skeleton";
import SkeletonSelect from "../components/skeletons/SkeletonSelect.jsx";

function ProductDetails(props) {

    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [productData, setProductData] = useState({});
    const [loadedImages, setLoadedImages] = useState(0);


    // ---------------- FETCH PRODUCT ----------------
    useEffect(() => {

        const fetchProduct = async () => {
            setLoading(true);
            const res = await api.get(`/products/${id}`);
            const p = res.data.data;
            setProductData(p);

            console.log(p);
            setLoading(false);
        };

        fetchProduct();
    }, [id]);

    const handleImageLoad = (index) => {
        setLoadedImages((prev) => prev + 1);
    };

    return (
        <>
            <div className="page-header">
                <div className="page-title">
                    <h4>Product Details</h4>
                    <h6>Full details of a product</h6>
                </div>
            </div>
            <div className="row">
                <div className="col-lg-8 col-sm-12">
                    {/*Product Information*/}
                    <div className="col-lg-12 col-sm-12">
                        <div className="card border  mb-3">
                            <div className="card-header bg-transparent border-bottom">
                                <div className="card-title">Product Information</div>
                            </div>
                            <div className="card-body">
                                <div className="productdetails">
                                    <ul className="product-bar">
                                        {loading ? (
                                            <li>
                                                <h4>
                                                    <SkeletonTableCell width={80} height={14} />
                                                </h4>
                                                <h6>
                                                    <SkeletonTableCell width="100%" height={16} />
                                                </h6>
                                            </li>
                                        ) : (
                                            <li>
                                                <h4>Product</h4>
                                                <h6>{productData.name}</h6>
                                            </li>
                                        )}

                                        {loading ? (
                                            <li>
                                                <h4>
                                                    <SkeletonTableCell width={80} height={14} />
                                                </h4>
                                                <h6>
                                                    <SkeletonTableCell width="100%" height={16} />
                                                </h6>
                                            </li>
                                        ) : (
                                            <li>
                                                <h4>Category</h4>
                                                <h6>{productData.category_name}</h6>
                                            </li>
                                        )}

                                        {loading ? (
                                            <li>
                                                <h4>
                                                    <SkeletonTableCell width={80} height={14} />
                                                </h4>
                                                <h6>
                                                    <SkeletonTableCell width="100%" height={16} />
                                                </h6>
                                            </li>
                                        ) : (
                                            <li>
                                                <h4>Sub Category</h4>
                                                <h6>{productData.subcategory_name}</h6>
                                            </li>
                                        )}

                                        {loading ? (
                                            <li>
                                                <h4>
                                                    <SkeletonTableCell width={80} height={14} />
                                                </h4>
                                                <h6>
                                                    <SkeletonTableCell width="100%" height={16} />
                                                </h6>
                                            </li>
                                        ) : (
                                            <li>
                                                <h4>Brand</h4>
                                                <h6>{productData.brand_name}</h6>
                                            </li>
                                        )}

                                        {loading ? (
                                            <li>
                                                <h4>
                                                    <SkeletonTableCell width={80} height={14} />
                                                </h4>
                                                <h6>
                                                    <SkeletonTableCell width="100%" height={16} />
                                                </h6>
                                            </li>
                                        ) : (
                                            <li>
                                                <h4>Company rate</h4>
                                                <h6>{productData.company_rate}</h6>
                                            </li>
                                        )}

                                        {loading ? (
                                            <li>
                                                <h4>
                                                    <SkeletonTableCell width={80} height={14} />
                                                </h4>
                                                <h6>
                                                    <SkeletonTableCell width="100%" height={16} />
                                                </h6>
                                            </li>
                                        ) : (
                                            <li>
                                                <h4>Agent rate</h4>
                                                <h6>{productData.agent_rate}</h6>
                                            </li>
                                        )}

                                        {loading ? (
                                            <li>
                                                <h4>
                                                    <SkeletonTableCell width={80} height={14} />
                                                </h4>
                                                <h6>
                                                    <SkeletonTableCell width="100%" height={16} />
                                                </h6>
                                            </li>
                                        ) : (
                                            <li>
                                                <h4>Description</h4>
                                                <h6>{parse(productData.description)}</h6>
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            </div>

                        </div>
                    </div>
                    {/*Caractéristique*/}
                    <div className="col-lg-12 col-sm-12">
                        <div className="card border  mb-3">
                            <div className="card-header bg-transparent border-bottom">
                                <div className="card-title">Caractéristique </div>
                            </div>
                            <div className="card-body">
                                <div className="productdetails">
                                    <ul className="product-bar">
                                        {loading ? (
                                            <>
                                                {[...Array(7)].map((_, index) => (
                                                    <li key={index}>
                                                        <h4>
                                                            <SkeletonTableCell width={80} height={14} />
                                                        </h4>
                                                        <h6>
                                                            <SkeletonTableCell width="100%" height={16} />
                                                        </h6>
                                                    </li>
                                                ))}
                                            </>
                                        ) : (
                                            <>
                                                {productData.attributes.map((row, index) => (
                                                    <li>
                                                        <h4>{row.attribute_name}</h4>
                                                        <h6>{row.value}</h6>
                                                    </li>
                                                ))}
                                            </>
                                        )}

                                    </ul>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-sm-12">
                    <div className="card border mb-3">
                        <div className="card-header bg-transparent border-bottom">
                            <div className="card-title">Images</div>
                        </div>
                        <div className="card-body">

                            {/* ===== SKELETON AVANT DONNÉES ===== */}
                            {loading ? (
                                [...Array(3)].map((_, i) => (
                                    <figure
                                        key={i}
                                        className="figure position-relative"
                                        style={{ width: "100%", height: "200px" }}
                                    >
                                        <Skeleton
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                borderRadius: 6,
                                            }}
                                        />
                                    </figure>
                                ))
                            ) : (
                                /* ===== DONNÉES CHARGÉES ===== */
                                productData.photos?.map((row, index) => {
                                    const isLoaded = loadedImages[index];

                                    return (
                                        <figure
                                            key={index}
                                            className="figure position-relative"
                                            style={{ width: "100%", height: "200px" }}
                                        >
                                            {/* Skeleton image */}
                                            {!isLoaded && (
                                                <Skeleton
                                                    style={{
                                                        position: "absolute",
                                                        top: 0,
                                                        left: 0,
                                                        width: "100%",
                                                        height: "100%",
                                                        borderRadius: 6,
                                                    }}
                                                />
                                            )}

                                            <img
                                                src={row.photo_url}
                                                alt=""
                                                loading="lazy"
                                                className="bd-placeholder-img figure-img img-fluid rounded card-img"
                                                style={{
                                                    width: "100%",
                                                    objectFit: "cover",
                                                    opacity: isLoaded ? 1 : 0,
                                                    transition: "opacity .3s ease",
                                                }}
                                                onLoad={() =>
                                                    setLoadedImages(prev => ({
                                                        ...prev,
                                                        [index]: true
                                                    }))
                                                }
                                            />
                                        </figure>
                                    );
                                })
                            )}



                        </div>
                    </div>
                </div>
            </div>
            {/*Variants*/}
            <div className="row">
                <div className="col-lg-12 col-sm-12">
                    <div className="card border  mb-3">
                        <div className="card-header bg-transparent border-bottom">
                            <div className="card-title">Variant </div>
                        </div>
                        <div className="card-body">
                            <div className="table-responsive">
                                <table className="table table-borderless custom-table">
                                    <thead className="thead-light">
                                    <tr>
                                        <th>Nom</th>
                                        <th>Prix</th>
                                        <th>Poids</th>
                                        <th>Poids volumétrique</th>
                                        <th>SKU</th>
                                        <th>Status</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                        {loading ? (
                                            <>
                                                {[...Array(7)].map((_, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            <SkeletonTableCell width={80} height={14} />
                                                        </td>
                                                        <td>
                                                            <SkeletonTableCell width={80} height={14} />
                                                        </td>
                                                        <td>
                                                            <SkeletonTableCell width={80} height={14} />
                                                        </td>
                                                        <td>
                                                            <SkeletonTableCell width={80} height={14} />
                                                        </td>
                                                        <td>
                                                            <SkeletonTableCell width={80} height={14} />
                                                        </td>
                                                        <td>
                                                            <SkeletonTableCell width={80} height={14} />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </>
                                        ) : (
                                            <>
                                                {productData.variants.map((row, index) => (
                                                    <tr>
                                                        <td>{row.name}</td>
                                                        <td>{row.price}</td>
                                                        <td>{row.weight}</td>
                                                        <td>{row.volumetric_weight}</td>
                                                        <td>{row.sku}</td>
                                                        <td>
                                                            {row.active === 1 ? (
                                                                <span className="badge badge-success badge-xs d-inline-flex align-items-center">
                                                                    <i className="ti ti-circle-filled fs-5 me-1"></i>Active
                                                                </span>
                                                            ) : (
                                                                <span className="badge badge-danger badge-xs d-inline-flex align-items-center">
                                                                    <i className="ti ti-circle-filled fs-5 me-1"></i>Inactive
                                                                </span>
                                                            )}

                                                        </td>
                                                    </tr>
                                                ))}
                                            </>
                                        )}


                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </>
    );
}

export default ProductDetails;
import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function ProductCardSkeleton({ count = 12 }) {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className="col-sm-4 col-md-3 col-lg-4 col-xl-3 col-xxl-4">
                    <div className="product-info card mb-0">

                        {/* IMAGE – même structure que le produit */}
                        <a className="pro-img">
                            <div style={{ position: "relative", width: "100%", paddingTop: "75%" }}>

                                <Skeleton
                                    style={{
                                        position: "absolute",
                                        top: 0,
                                        left: 0,
                                        width: "100%",
                                        height: "100%",
                                    }}
                                />

                            </div>

                        </a>

                        {/* Catégorie */}
                        <h6 className="cat-name">
                            <Skeleton width={80} />
                        </h6>

                        {/* Nom produit */}
                        <h6 className="product-name">
                            <Skeleton width="100%" />
                        </h6>

                        {/* Select variant */}
                        <Skeleton height={34} width="100%" />

                        {/* Prix */}
                        <div className="d-flex align-items-center justify-content-between price">
                            <Skeleton width={100} />
                        </div>

                        {/* Actions + badge */}
                        <div
                            className="d-flex align-items-center justify-content-between price"
                            style={{
                                marginTop: "6px",
                                paddingTop: "8px",
                                borderTop: "1px dashed #E6EAED",
                            }}
                        >
                            <Skeleton width={90} height={24} />
                            <Skeleton width={60} height={20} />
                        </div>

                    </div>
                </div>
            ))}
        </>
    );
}

export default ProductCardSkeleton;

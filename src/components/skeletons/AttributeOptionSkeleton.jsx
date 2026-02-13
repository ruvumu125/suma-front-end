// AttributeOptionSkeleton.jsx
import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const AttributeOptionSkeleton = ({ rows = 3 }) => {
    return (
        <>
            {Array.from({ length: rows }).map((_, index) => (
                <div className="row" key={index} style={{ marginBottom: "15px" }}>
                    {/* Champ texte */}
                    <div className="col-lg-5 col-sm-5 col-5">
                        <Skeleton height={38} />
                    </div>

                    {/* Switch */}
                    <div className="col-lg-5 col-sm-5 col-5">
                        <div
                            className="form-check form-check-lg form-switch"
                            style={{
                                border: "1px solid #FE9F43",
                                padding: "5px 10px",
                                display: "flex",
                                alignItems: "center",
                                borderRadius: "4px",
                            }}
                        >
                            <Skeleton width={20} height={20} style={{ marginRight: 8 }} />
                            <Skeleton width={80} height={20} />
                        </div>
                    </div>

                    {/* Bouton supprimer */}
                    <div className="col-lg-2 col-sm-2 col-2 ps-0">
                        <div className="add-icon tab">
                            <Skeleton circle width={32} height={32} />
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
};

export default AttributeOptionSkeleton;

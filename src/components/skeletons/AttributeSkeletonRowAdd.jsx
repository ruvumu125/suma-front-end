import React from 'react';
import Skeleton from "react-loading-skeleton";

function AttributeSkeletonRowAdd(props) {
    return (
        <div className="col-lg-4 col-sm-6 col-12 mb-3">
            <div className="border p-2 br-8 border-secondary">
                <div className="d-flex justify-content-between align-items-center">
                    <div style={{ width: "60%" }}>
                        <Skeleton height={16} />
                    </div>
                    <div style={{ width: "30%" }}>
                        <Skeleton height={16} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AttributeSkeletonRowAdd;
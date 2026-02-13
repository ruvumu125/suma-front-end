import React from 'react';

const SkeletonInput = ({ height = 38 }) => (
    <div className="placeholder-glow">
        <span
            className="placeholder col-12"
            style={{ height, borderRadius: "4px" }}
        ></span>
    </div>
);

export default SkeletonInput;
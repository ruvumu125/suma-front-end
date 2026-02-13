import React from 'react';
import SkeletonInput from "./SkeletonInput.jsx";
import SkeletonSelect from "./SkeletonSelect.jsx";

const AttributeSkeletonRow = () => (
    <div className="row mb-3">
        <div className="col-lg-5 col-sm-5 col-5">
            <SkeletonSelect />
        </div>
        <div className="col-lg-5 col-sm-5 col-5">
            <SkeletonInput />
        </div>
        <div className="col-lg-2 col-sm-2 col-2 ps-0">
            <SkeletonInput />
        </div>
    </div>
);


export default AttributeSkeletonRow;
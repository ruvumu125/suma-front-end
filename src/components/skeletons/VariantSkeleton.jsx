import React from 'react';
import SkeletonInput from "./SkeletonInput.jsx";

const VariantSkeleton = () => (
    <div className="row mb-3">
        <div className="col-lg-3 col-3"><SkeletonInput /></div>
        <div className="col-lg-2 col-2"><SkeletonInput /></div>
        <div className="col-lg-2 col-2"><SkeletonInput /></div>
        <div className="col-lg-2 col-2"><SkeletonInput /></div>
        <div className="col-lg-2 col-2"><SkeletonInput /></div>
        <div className="col-lg-1 col-1"><SkeletonInput /></div>
    </div>
);


export default VariantSkeleton;
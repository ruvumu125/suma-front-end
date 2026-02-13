// src/components/skeletons/TableSkeleton.jsx
import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function TableSkeleton({ rows = 5 }) {
    return (
        <>
            {Array.from({ length: rows }).map((_, i) => (
                <tr key={i}>
                    <td><Skeleton circle height={40} width={40} /></td>
                    <td><Skeleton width={120} /></td>
                    <td><Skeleton width={200} /></td>
                    <td><Skeleton width={100} /></td>
                    <td><Skeleton width={80} /></td>
                    <td><Skeleton width={50} /></td>
                </tr>
            ))}
        </>
    );
}

export default TableSkeleton;

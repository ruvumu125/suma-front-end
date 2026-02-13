import React from "react";

function SkeletonTableCell({ width = "100%", height = 14, style }) {
    return (
        <div
            style={{
                width,
                height,
                borderRadius: 4,
                background:
                    "linear-gradient(90deg, #e0e0e0 25%, #f5f5f5 37%, #e0e0e0 63%)",
                backgroundSize: "400% 100%",
                animation: "skeletonMove 1.4s linear infinite",
                ...style
            }}
        >
            <style>
                {`
                @keyframes skeletonMove {
                    0% { background-position: 100% 0; }
                    100% { background-position: 0 0; }
                }
            `}
            </style>
        </div>
    );
}

export default SkeletonTableCell;

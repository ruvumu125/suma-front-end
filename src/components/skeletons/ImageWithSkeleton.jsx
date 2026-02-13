import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function ImageWithSkeleton({ src, alt }) {
    const [loaded, setLoaded] = useState(false);

    return (
        <>
            {!loaded && (
                <Skeleton style={{ position: "absolute", inset: 0 }} />
            )}

            <img
                src={src}
                alt={alt}
                onLoad={() => setLoaded(true)}
                style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    opacity: loaded ? 1 : 0,
                    transition: "opacity 0.3s ease-in-out",
                }}
            />
        </>

    );
}

export default ImageWithSkeleton;

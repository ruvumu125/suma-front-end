import React, {useEffect, useState} from 'react';
import api from "../../api/api.jsx";

function ActivateDesableVariantModal({ variant, onVariantActivateDesactivate }) {

    const [loading, setLoading] = useState(false);
    const [variantId, setVariantId] = useState("");
    const [variantName, setVariantName] = useState("");
    const [actionName, setActionName] = useState("");
    const [errors, setErrors] = useState({});
    const [error, setError] = useState(null);

    useEffect(() => {
        if (variant) {
            setVariantId(variant.id || "");
            setVariantName(variant.name || "");
            setActionName(variant.active === 1 ? "désactiver" : "activer");

        }
    }, [variant]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!variant) return;
        setLoading(true);
        setErrors({});
        setError(null);

        try {
            const res = await api.patch(`/products/variant/toggle/${variantId}`);

            if (onVariantActivateDesactivate) {
                onVariantActivateDesactivate(res.data.data);
            }

            // fermer modal
            const modalEl = document.getElementById("activate-desable-variant");
            const modal = window.bootstrap.Modal.getInstance(modalEl);
            modal.hide();
        } catch (err) {
            if (err.response?.data?.data) {
                setErrors(err.response.data.data);
            } else {
                setError(err.response?.data?.message || "Erreur lors de la mise à jour");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div id="activate-desable-variant" className="modal fade" tabIndex="-1" role="dialog" aria-hidden="true">
            <div className="modal-dialog modal-top">
                <div className="modal-content">
                    <div className="modal-header">
                        <h4 className="modal-title" id="topModalLabel">Activation/désactivation</h4>
                        <button type="button" className="close" data-bs-dismiss="modal" aria-label="Close"><span aria-hidden="true">×</span></button>
                    </div>
                    <div className="modal-body">
                        {error && (
                            <div className="alert alert-danger py-1">
                                {error}
                            </div>
                        )}
                        <h6>Voulez-vous vraiment {actionName} {variantName} ?</h6>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-cancel me-2 " data-bs-dismiss="modal">Close</button>
                        <button
                            onClick={handleSubmit}
                            type="button"
                            className="btn btn-primary"
                            disabled={loading}
                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ActivateDesableVariantModal;
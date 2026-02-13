import React, {useEffect, useState} from 'react';

function DetailsDeliveryZoneModal({ deliveryZone}) {

    const [name, setName] = useState("");
    const [latitude, setLatitude] = useState("");
    const [longitude, setLongitude] = useState("");
    const [baseFeePerKg, setBaseFeePerKg] = useState("");
    const [volumetricFactor, setVolumetricFactor] = useState("");
    const [minFee, setMinFee] = useState("");
    const [maxFee, setMaxFee] = useState("");
    const [active, setActive] = useState(true);

    const [selectedCountry, setSelectedCountry] = useState("");
    const [selectedProvince, setSelectedProvince] = useState("");
    const [selectedCommune, setSelectedCommune] = useState("");
    const [selectedZone, setSelectedZone] = useState("");
    const [selectedQuartier, setSelectedQuartier] = useState("");

    /* =======================
       INIT FORM (EDIT)
    ======================= */
    useEffect(() => {
        if (!deliveryZone) return;

        setName(deliveryZone.name || "");
        setLatitude(deliveryZone.latitude || "");
        setLongitude(deliveryZone.longitude || "");
        setBaseFeePerKg(deliveryZone.base_fee_per_kg || "");
        setVolumetricFactor(deliveryZone.volumetric_factor || "");
        setMinFee(deliveryZone.min_fee || "");
        setMaxFee(deliveryZone.max_fee || "");
        setActive(!!deliveryZone.active);

        setSelectedCountry(deliveryZone.country);
        setSelectedProvince(deliveryZone.level1_name);
        setSelectedCommune(deliveryZone.level2_name);
        setSelectedZone(deliveryZone.level3_name);
        setSelectedQuartier(deliveryZone.level4_name);

    }, [deliveryZone]);

    return (
        <div className="modal fade" id="details-delivery-zone">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                        <div className="page-title">
                            <h4>Edit Sub Category</h4>
                        </div>
                        <button
                            type="button"
                            className="close bg-danger text-white fs-16"
                            data-bs-dismiss="modal">
                            <span>&times;</span>
                        </button>
                    </div>
                    <div className="modal-body">
                        <div className="productdetails">
                            <ul className="product-bar">
                                <li>
                                    <h4>Delivery zone</h4>
                                    <h6>{name}</h6>
                                </li>
                                <li>
                                    <h4>Country</h4>
                                    <h6>{selectedCountry}</h6>
                                </li>
                                <li>
                                    <h4>Province</h4>
                                    <h6>{selectedProvince}</h6>
                                </li>
                                <li>
                                    <h4>Commune</h4>
                                    <h6>{selectedCommune}</h6>
                                </li>
                                <li>
                                    <h4>Zone</h4>
                                    <h6>{selectedZone}</h6>
                                </li>
                                <li>
                                    <h4>Quartier</h4>
                                    <h6>{selectedQuartier}</h6>
                                </li>

                                <li>
                                    <h4>Latitude</h4>
                                    <h6>{latitude}</h6>
                                </li>
                                <li>
                                    <h4>Longitude</h4>
                                    <h6>{longitude}</h6>
                                </li>
                                <li>
                                    <h4>Prix par kilo</h4>
                                    <h6>{baseFeePerKg}</h6>
                                </li>
                                <li>
                                    <h4>Facteur volumétrique</h4>
                                    <h6>{volumetricFactor}</h6>
                                </li>
                                <li>
                                    <h4>Frais minimum</h4>
                                    <h6>{minFee}</h6>
                                </li>
                                <li>
                                    <h4>Frais maximum</h4>
                                    <h6>{maxFee}</h6>
                                </li>
                                <li>
                                    <h4>Status</h4>
                                    <h6>
                                        <span
                                            className={`badge ${active ? "bg-success" : "bg-danger"
                                            } fw-medium fs-10`}>
                                                    {active ? "Active" : "Inactive"}
                                                </span>
                                    </h6>
                                </li>

                            </ul>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn me-2 btn-secondary" data-bs-dismiss="modal">Cancel</button>

                    </div>

                </div>
            </div>
        </div>
    );
}

export default DetailsDeliveryZoneModal;
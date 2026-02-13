// src/components/deliveryzone/EditDeliveryZoneModal.jsx
import React, { useEffect, useState } from "react";
import reactSelectStyles from "../../styles/reactSelectStyles.jsx";
import Select from "react-select";
import api from "../../api/api.jsx";

function EditDeliveryZoneModal({ deliveryZone, onDeliveryZoneUpdated }) {

    const countries = [{ value: "BI", label: "Burundi" }];

    const [selectedCountry, setSelectedCountry] = useState(null);

    const [provinces, setProvinces] = useState([]);
    const [selectedProvince, setSelectedProvince] = useState(null);

    const [communes, setCommunes] = useState([]);
    const [selectedCommune, setSelectedCommune] = useState(null);

    const [zones, setZones] = useState([]);
    const [selectedZone, setSelectedZone] = useState(null);

    const [quartiers, setQuartiers] = useState([]);
    const [selectedQuartier, setSelectedQuartier] = useState(null);

    const [name, setName] = useState("");
    const [latitude, setLatitude] = useState("");
    const [longitude, setLongitude] = useState("");
    const [baseFeePerKg, setBaseFeePerKg] = useState("");
    const [volumetricFactor, setVolumetricFactor] = useState("");
    const [minFee, setMinFee] = useState("");
    const [maxFee, setMaxFee] = useState("");
    const [active, setActive] = useState(true);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState({});

    /* =======================
       DEFAULT COUNTRY
    ======================= */
    useEffect(() => {
        setSelectedCountry(countries[0]);
    }, []);

    /* =======================
       PROVINCES
    ======================= */
    useEffect(() => {
        const fetchProvinces = async () => {
            const res = await api.get("/locations/provinces");
            setProvinces(res.data.data.map(p => ({ value: p, label: p })));
        };
        fetchProvinces();
    }, []);

    /* =======================
       COMMUNES
    ======================= */
    useEffect(() => {
        if (!selectedProvince) {
            setCommunes([]);
            setSelectedCommune(null);
            return;
        }

        const fetchCommunes = async () => {
            const res = await api.get(`/locations/communes/${selectedProvince.value}`);
            setCommunes(res.data.data.map(c => ({ value: c, label: c })));
        };

        fetchCommunes();
    }, [selectedProvince]);

    /* =======================
       ZONES
    ======================= */
    useEffect(() => {
        if (!selectedCommune) {
            setZones([]);
            setSelectedZone(null);
            return;
        }

        const fetchZones = async () => {
            const res = await api.get(
                `/locations/zones/${selectedProvince.value}/${selectedCommune.value}`
            );
            setZones(res.data.data.map(z => ({ value: z, label: z })));
        };

        fetchZones();
    }, [selectedCommune, selectedProvince]);

    /* =======================
       QUARTIERS
    ======================= */
    useEffect(() => {
        if (!selectedZone) {
            setQuartiers([]);
            setSelectedQuartier(null);
            return;
        }

        const fetchQuartiers = async () => {
            const res = await api.get(
                `/locations/collines/${selectedProvince.value}/${selectedCommune.value}/${selectedZone.value}`
            );
            setQuartiers(res.data.data.map(q => ({ value: q, label: q })));
        };

        fetchQuartiers();
    }, [selectedZone, selectedProvince, selectedCommune]);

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

        setSelectedCountry(countries[0]);
        setSelectedProvince({ value: deliveryZone.level1_name, label: deliveryZone.level1_name });
        setSelectedCommune({ value: deliveryZone.level2_name, label: deliveryZone.level2_name });
        setSelectedZone({ value: deliveryZone.level3_name, label: deliveryZone.level3_name });
        setSelectedQuartier({ value: deliveryZone.level4_name, label: deliveryZone.level4_name });

    }, [deliveryZone]);

    /* =======================
       SUBMIT
    ======================= */
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!deliveryZone) return;

        setLoading(true);
        setError(null);
        setErrors({});

        const payload = {
            name,
            country: selectedCountry?.label,
            level1_name: selectedProvince?.value,
            level2_name: selectedCommune?.value,
            level3_name: selectedZone?.value,
            level4_name: selectedQuartier?.value,
            latitude,
            longitude,
            base_fee_per_kg: baseFeePerKg,
            volumetric_factor: volumetricFactor,
            min_fee: minFee,
            max_fee: maxFee,
            active
        };

        try {
            const res = await api.put(
                `/delivery-zones/${deliveryZone.id}`,
                payload
            );

            onDeliveryZoneUpdated && onDeliveryZoneUpdated(res.data.data);

            const modalEl = document.getElementById("edit-delivery-zone");
            window.bootstrap.Modal.getInstance(modalEl).hide();

        } catch (err) {
            if (err.response?.data?.data) {
                setErrors(err.response.data.data);
            } else {
                setError("Erreur lors de la mise à jour");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal fade" id="edit-delivery-zone">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">

                    <div className="modal-header">
                        <div className="page-title">
                            <h4>Edit Delivery Zone</h4>
                        </div>
                        <button
                            type="button"
                            className="close bg-danger text-white fs-16"
                            data-bs-dismiss="modal"
                        >
                            <span>&times;</span>
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">

                            {error && (
                                <div className="alert alert-danger py-1">
                                    {error}
                                </div>
                            )}

                            {/* ⬇⬇⬇
                               TOUT LE JSX CI-DESSOUS
                               EST IDENTIQUE À AddDeliveryZoneModal
                            ⬇⬇⬇ */}

                            {/* NAME + COUNTRY */}
                            <div className="row">
                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Delivery zone</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                        {errors.name && <div className="text-danger fs-12">{errors.name[0]}</div>}
                                    </div>
                                </div>

                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Country</label>
                                        <Select
                                            options={countries}
                                            value={selectedCountry}
                                            styles={reactSelectStyles}
                                        />
                                        {errors.country && <div className="text-danger fs-12">{errors.country[0]}</div>}
                                    </div>
                                </div>
                            </div>

                            {/* PROVINCE + COMMUNE */}
                            <div className="row">
                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Province</label>
                                        <Select
                                            options={provinces}
                                            value={selectedProvince}
                                            onChange={(val) => {
                                                setSelectedProvince(val);
                                                // Reset les selects dépendants
                                                setSelectedCommune(null);
                                                setCommunes([]);
                                                setSelectedZone(null);
                                                setZones([]);
                                                setSelectedQuartier(null);
                                                setQuartiers([]);
                                            }}
                                            styles={reactSelectStyles}
                                        />
                                        {errors.level1_name && <div className="text-danger fs-12">{errors.level1_name[0]}</div>}
                                    </div>
                                </div>

                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Commune</label>
                                        <Select
                                            options={communes}
                                            value={selectedCommune}
                                            onChange={(val) => {
                                                setSelectedCommune(val);
                                                // Reset les selects dépendants
                                                setSelectedZone(null);
                                                setZones([]);
                                                setSelectedQuartier(null);
                                                setQuartiers([]);
                                            }}
                                            styles={reactSelectStyles}
                                            isDisabled={!selectedProvince}
                                        />
                                        {errors.level2_name && <div className="text-danger fs-12">{errors.level2_name[0]}</div>}
                                    </div>
                                </div>
                            </div>

                            {/* ZONE + QUARTIER */}
                            <div className="row">
                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Zone</label>
                                        <Select
                                            options={zones}
                                            value={selectedZone}
                                            onChange={(val) => {
                                                setSelectedZone(val);
                                                // Reset quartier
                                                setSelectedQuartier(null);
                                                setQuartiers([]);
                                            }}
                                            styles={reactSelectStyles}
                                            isDisabled={!selectedCommune}
                                        />
                                        {errors.level3_name && <div className="text-danger fs-12">{errors.level3_name[0]}</div>}
                                    </div>
                                </div>

                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Quartier</label>
                                        <Select
                                            options={quartiers}
                                            value={selectedQuartier}
                                            onChange={setSelectedQuartier}
                                            styles={reactSelectStyles}
                                            isDisabled={!selectedZone}
                                        />
                                        {errors.level4_name && <div className="text-danger fs-12">{errors.level4_name[0]}</div>}
                                    </div>
                                </div>
                            </div>

                            {/* LAT / LNG */}
                            <div className="row">
                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Latitude</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={latitude}
                                            onChange={(e) => setLatitude(e.target.value)}
                                        />
                                        {errors.latitude && <div className="text-danger fs-12">{errors.latitude[0]}</div>}
                                    </div>
                                </div>

                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Longitude</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={longitude}
                                            onChange={(e) => setLongitude(e.target.value)}
                                        />
                                        {errors.longitude && <div className="text-danger fs-12">{errors.longitude[0]}</div>}
                                    </div>
                                </div>
                            </div>

                            {/* FEES */}
                            <div className="row">
                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Prix par kilo</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={baseFeePerKg}
                                            onChange={(e) => setBaseFeePerKg(e.target.value)}
                                        />
                                        {errors.base_fee_per_kg && <div className="text-danger fs-12">{errors.base_fee_per_kg[0]}</div>}
                                    </div>
                                </div>

                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Facteur volumétrique</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={volumetricFactor}
                                            onChange={(e) => setVolumetricFactor(e.target.value)}
                                        />
                                        {errors.volumetric_factor && <div className="text-danger fs-12">{errors.volumetric_factor[0]}</div>}
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Frais minimum</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={minFee}
                                            onChange={(e) => setMinFee(e.target.value)}
                                        />
                                        {errors.min_fee && <div className="text-danger fs-12">{errors.min_fee[0]}</div>}
                                    </div>
                                </div>

                                <div className="col-sm-6 col-12">
                                    <div className="mb-3">
                                        <label className="form-label">Frais maximum</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={maxFee}
                                            onChange={(e) => setMaxFee(e.target.value)}
                                        />
                                        {errors.max_fee && <div className="text-danger fs-12">{errors.max_fee[0]}</div>}
                                    </div>
                                </div>
                            </div>

                            {/* STATUS */}
                            <div className="mb-0">
                                <div className="status-toggle modal-status d-flex justify-content-between align-items-center">
                                    <span className="status-label">Status</span>
                                    <input
                                        type="checkbox"
                                        id="editStatus"
                                        className="check"
                                        checked={active}
                                        onChange={() => setActive(!active)}
                                    />
                                    <label htmlFor="editStatus" className="checktoggle"></label>
                                </div>
                            </div>

                        </div>

                        <div className="modal-footer">
                            <button type="button" className="btn me-2 btn-secondary" data-bs-dismiss="modal">
                                Cancel
                            </button>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </div>
    );
}

export default EditDeliveryZoneModal;

import React, { useEffect, useState } from "react";
import { Edit, Trash2, Eye } from "react-feather";
import api from "../api/api.jsx";
import TableSkeleton from "../components/skeletons/TableSkeleton.jsx";
import Pagination from "../components/pagination/Pagination.jsx";
import AddDeliveryZoneModal from "../components/deliveryzone/AddDeliveryZoneModal.jsx";
import EditDeliveryZoneModal from "../components/deliveryzone/EditDeliveryZoneModal.jsx";
import DetailsDeliveryZoneModal from "../components/deliveryzone/DetailsDeliveryZoneModal.jsx";

function DeliveryZones() {

    const [zones, setZones] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedZone, setSelectedZone] = useState(null);

    // pagination & search
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");

    const fetchDeliveryZones = async (page = 1, searchTerm = "") => {
        setLoading(true);
        try {
            const res = await api.get("/delivery-zones", {
                params: {
                    page,
                    per_page: perPage,
                    search: searchTerm,
                },
            });

            console.log(res);

            setZones(res.data.data.delivery_zones);
            setCurrentPage(res.data.data.pagination.current_page);
            setTotalPages(res.data.data.pagination.total_pages);
        } catch (err) {
            console.error("Erreur fetch delivery zones :", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDeliveryZones();
    }, []);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearch(value);
        fetchDeliveryZones(1, value);
    };

    const handlePageChange = (page) => {
        fetchDeliveryZones(page, search);
    };

    return (
        <>
            {/* HEADER */}
            <div className="page-header">
                <div className="add-item d-flex">
                    <div className="page-title">
                        <h4 className="fw-bold">Delivery zones</h4>
                        <h6>Manage your delivery zones</h6>
                    </div>
                </div>

                <ul className="table-top-head">
                    <li><a title="Pdf"><img src="assets/img/pdf.svg" alt="img" /></a></li>
                    <li><a title="Excel"><img src="assets/img/excel.svg" alt="img" /></a></li>
                    <li><a title="Refresh"><i className="ti ti-refresh"></i></a></li>
                    <li><a title="Collapse"><i className="ti ti-chevron-up"></i></a></li>
                </ul>

                <div className="page-btn">
                    <a
                        href="#"
                        className="btn btn-primary"
                        data-bs-toggle="modal"
                        data-bs-target="#add-delivery-zone"
                    >
                        <i className="ti ti-circle-plus me-1"></i>
                        Add Delivery zone
                    </a>
                </div>
            </div>

            {/* TABLE */}
            <div className="card">
                <div className="card-header d-flex align-items-center justify-content-between flex-wrap row-gap-3">
                    <div className="search-set">
                        <div className="searchinputs input-group">
                            <input
                                type="text"
                                placeholder="Search"
                                value={search}
                                onChange={handleSearchChange}
                            />
                            <div className="search-addon">
                                <span><i className="ti ti-search"></i></span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table">
                            <thead className="thead-light">
                            <tr>
                                <th>zone name</th>
                                <th>Pays</th>
                                <th>Province</th>
                                <th>Commune</th>
                                <th>Zone</th>
                                <th>Quartier</th>
                                <th>Created Date</th>
                                <th>Status</th>
                                <th className="no-sort"></th>
                            </tr>
                            </thead>

                            <tbody>
                            {loading ? (
                                <TableSkeleton rows={5} />
                            ) : zones.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="text-center py-3">
                                        Aucune zone de livraison
                                    </td>
                                </tr>
                            ) : (
                                zones.map((zone) => (
                                    <tr key={zone.id}>
                                        <td>{zone.name}</td>
                                        <td>{zone.country}</td>
                                        <td>{zone.level1_name}</td>
                                        <td>{zone.level2_name}</td>
                                        <td>{zone.level3_name}</td>
                                        <td>{zone.level4_name}</td>
                                        <td>{zone.created_at}</td>
                                        <td>
                                                <span
                                                    className={`badge ${
                                                        zone.active ? "bg-success" : "bg-danger"
                                                    } fw-medium fs-10`}
                                                >
                                                    {zone.active ? "Active" : "Inactive"}
                                                </span>
                                        </td>
                                        <td className="action-table-data">
                                            <div className="edit-delete-action">
                                                {/* DETAILS */}
                                                <a
                                                    className="me-2 p-2"
                                                    href="#"
                                                    title="Details"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#details-delivery-zone"
                                                    onClick={() => setSelectedZone(zone)}>
                                                    <Eye size={18} color="#333" />
                                                </a>

                                                {/* EDIT */}
                                                <a
                                                    className="me-2 p-2"
                                                    href="#"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#edit-delivery-zone"
                                                    onClick={() => setSelectedZone(zone)}>
                                                    <Edit size={18} color="#333" />
                                                </a>

                                                {/* DELETE */}
                                                <a className="p-2" href="#">
                                                    <Trash2 size={18} color="#333" />
                                                </a>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </table>

                        <br />

                        {zones.length > 0 && (
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                        )}

                        <br />
                    </div>
                </div>
            </div>

            {/* ADD MODAL */}
            <AddDeliveryZoneModal
                onDeliveryZoneAdded={(res) =>
                    setZones((prev) => [res.data, ...prev])
                }
            />

            {/* EDIT MODAL */}
            <EditDeliveryZoneModal
                deliveryZone={selectedZone}
                onDeliveryZoneUpdated={(updatedZone) =>
                    setZones((prev) =>
                        prev.map((z) => (z.id === updatedZone.id ? updatedZone : z))
                    )
                }
            />

            {/* DETAILS MODAL */}
            <DetailsDeliveryZoneModal
                deliveryZone={selectedZone}
            />
        </>
    );
}

export default DeliveryZones;

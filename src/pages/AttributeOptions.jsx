import React, {useCallback, useEffect, useState} from 'react';
import TableSkeleton from "../components/skeletons/TableSkeleton.jsx";
import {Edit, Trash2} from "react-feather";
import Pagination from "../components/pagination/Pagination.jsx";
import AddAttributeModal from "../components/attribute/AddAttributeModal.jsx";
import EditAttributeModal from "../components/attribute/EditAttributeModal.jsx";
import api from "../api/api.jsx";
import ShowAttributeOptionsModal from "../components/attribute-option/ShowAttributeOptionsModal.jsx";
import {useNavigate} from "react-router-dom";

function AttributeOptions() {

    const navigate = useNavigate();
    const [attributes, setAttributes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedAttribute, setSelectedAttribute] = useState(null);

    // Pagination & search (IDENTIQUE Categories)
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);

    const fetchAttributes = async (page = 1, searchTerm = "") => {
        setLoading(true);
        try {
            const res = await api.get("/attributes/paginated", {
                params: {
                    page,
                    per_page: perPage,
                    search: searchTerm
                }
            });

            console.log(res.data.data.attributes);

            setAttributes(res.data.data.attributes);
            setCurrentPage(res.data.data.pagination.current_page);
            setTotalPages(res.data.data.pagination.total_pages);
        } catch (err) {
            console.error("Erreur fetch attributes:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAttributes();
    }, []);


    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearch(value);
        fetchAttributes(1, value); // reset page à 1
    };

    const handlePageChange = (page) => {
        fetchAttributes(page, search);
    };

    const handleAttributeUpdate = useCallback((updatedAttribute) => {

        // Mise à jour locale
        setAttributes(prev =>
            prev.map(attr =>
                attr.id === updatedAttribute.id ? { ...updatedAttribute } : attr
            )
        );

        // Optionnel : refetch complet si tu veux t’assurer que toutes les données sont à jour
        fetchAttributes(currentPage, search);

    }, [currentPage, search, fetchAttributes]);

    return (
        <>
            {/* HEADER — STRICTEMENT IDENTIQUE */}
            <div className="page-header">
                <div className="add-item d-flex">
                    <div className="page-title">
                        <h4 className="fw-bold">Variant Attributes</h4>
                        <h6>Manage your variant attributes</h6>
                    </div>
                </div>
                <ul className="table-top-head">
                    <li><a><img src="assets/img/pdf.svg" alt="img" /></a></li>
                    <li><a><img src="assets/img/excel.svg" alt="img" /></a></li>
                    <li><a><i className="ti ti-refresh"></i></a></li>
                    <li><a id="collapse-header"><i className="ti ti-chevron-up"></i></a></li>
                </ul>
                <div className="page-btn">
                    <a href="#" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#add-variant">
                        <i className="ti ti-circle-plus me-1"></i>Add Variant
                    </a>
                </div>
            </div>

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
                                <th>Variant</th>
                                <th>Type</th>
                                <th>Created Date</th>
                                <th>Status</th>
                                <th>Options</th>
                                <th className="no-sort"></th>
                            </tr>
                            </thead>

                            <tbody>
                            {loading ? (
                                <TableSkeleton rows={5} />
                            ) : attributes.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="text-center py-3">
                                        Aucune variante disponible
                                    </td>
                                </tr>
                            ) : (
                                attributes.map(attr => {
                                    const hasOptions = attr.options && attr.options.length > 0;
                                    return (
                                        <tr key={attr.id}>
                                            <td className="text-gray-9">{attr.name}</td>
                                            <td>
                                                {
                                                    attr.type === "text" ? "Texte"
                                                        : attr.type === "number" ? "Nombre"
                                                            : attr.type === "decimal" ? "Nombre décimal"
                                                                : attr.type === "boolean" ? "Booléen"
                                                                    : attr.type === "select" ? "Liste déroulante"
                                                                        : attr.type === "multiselect" ? "Sélection multiple"
                                                                            : attr.type === "color" ? "Couleur"
                                                                                : attr.type
                                                }
                                            </td>
                                            <td>{attr.created_at}</td>
                                            <td>
                                            <span
                                                className={`badge table-badge ${
                                                    attr.active ? "bg-success" : "bg-danger"
                                                } fw-medium fs-10`}>
                                                {attr.active ? "Active" : "Inactive"}
                                            </span>
                                            </td>
                                            <td>
                                                <button
                                                    type="button"
                                                    data-bs-toggle={hasOptions ? "modal" : undefined}
                                                    data-bs-target={hasOptions ? "#show-subcategory-attributes" : undefined}
                                                    onClick={() => hasOptions && setSelectedAttribute(attr)}
                                                    className="btn btn-soft-primary rounded-pill btn-sm"
                                                    disabled={!hasOptions}
                                                    title={!hasOptions ? "Aucune option disponible" : ""}
                                                >
                                                    Options
                                                </button>
                                            </td>
                                            <td className="action-table-data">
                                                <div className="edit-delete-action">
                                                    <a
                                                        className="me-2 p-2"
                                                        onClick={() => navigate(`/attribute-option-edit/${attr.id}`)}
                                                    >
                                                        <Edit size={18} color="#333" />
                                                    </a>
                                                    <a
                                                        className="p-2"
                                                        href="#"
                                                        data-bs-toggle="modal"
                                                        data-bs-target="#delete-modal"
                                                    >
                                                        <Trash2 size={18} color="#333" />
                                                    </a>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                            </tbody>
                        </table>

                        <br />

                        {attributes.length > 0 && (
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

            {/* MODALS — même logique que Categories */}
            <AddAttributeModal
                onAdded={(res) =>
                    setAttributes(prev => [res.data, ...prev])
                }
            />


            <EditAttributeModal
                attribute={selectedAttribute}
                onUpdated={handleAttributeUpdate}
            />

            <ShowAttributeOptionsModal
                attributeOption={selectedAttribute}
            />

        </>
    );
}

export default AttributeOptions;
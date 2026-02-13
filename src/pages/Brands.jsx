// src/pages/Brands.jsx
import React, { useEffect, useState } from "react";
import { Edit, Trash2 } from "react-feather";
import api from "../api/api.jsx";
import { API_BASE_URL } from "../config/env";

import AddBrandModal from "../components/brand/AddBrandModal.jsx";
import EditBrandModal from "../components/brand/EditBrandModal.jsx";
import TableSkeleton from "../components/skeletons/TableSkeleton.jsx";
import Pagination from "../components/pagination/Pagination.jsx";

function Brands() {
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBrand, setSelectedBrand] = useState(null);

    // pagination + search
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");

    const fetchBrands = async (page = 1, searchTerm = "") => {
        setLoading(true);
        try {
            const res = await api.get("/brands/paginated", {
                params: {
                    page,
                    per_page: perPage,
                    search: searchTerm,
                },
            });

            setBrands(res.data.data.brands);
            setCurrentPage(res.data.data.pagination.current_page);
            setTotalPages(res.data.data.pagination.total_pages);
        } catch (err) {
            console.error("Erreur fetch brands:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBrands();
    }, []);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearch(value);
        fetchBrands(1, value);
    };

    const handlePageChange = (page) => {
        fetchBrands(page, search);
    };

    return (
        <>
            {/* HEADER */}
            <div className="page-header">
                <div className="add-item d-flex">
                    <div className="page-title">
                        <h4 className="fw-bold">Brand</h4>
                        <h6>Manage your brands</h6>
                    </div>
                </div>

                <ul className="table-top-head">
                    <li><a title="Pdf"><img src="assets/img/pdf.svg" alt="img" /></a></li>
                    <li><a title="Excel"><img src="assets/img/excel.svg" alt="img" /></a></li>
                    <li><a title="Refresh"><i className="ti ti-refresh"></i></a></li>
                    <li><a title="Collapse"><i className="ti ti-chevron-up"></i></a></li>
                </ul>

                <div className="page-btn">
                    <a href="#" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#add-brand">
                        <i className="ti ti-circle-plus me-1"></i>Add Brand
                    </a>
                </div>
            </div>

            {/* TABLE */}
            <div className="card">
                <div className="card-header d-flex align-items-center justify-content-between flex-wrap row-gap-3">
                    {/* 🔍 SEARCH – style conservé */}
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
                                <th>Brand</th>
                                <th>Description</th>
                                <th>Created Date</th>
                                <th>Status</th>
                                <th className="no-sort"></th>
                            </tr>
                            </thead>

                            <tbody>
                            {loading ? (
                                <TableSkeleton rows={5} />
                            ) : brands.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="text-center py-3">
                                        Aucune marque disponible
                                    </td>
                                </tr>
                            ) : (
                                brands.map((brand) => (
                                    <tr key={brand.id}>
                                        <td>
                                            <div className="d-flex align-items-center">
                                                <a className="avatar avatar-md bg-light-900 p-1 me-2">
                                                    <img
                                                        className="object-fit-contain"
                                                        src={
                                                            brand.logo
                                                                ? `${API_BASE_URL}/storage/brand_logos/${brand.logo}`
                                                                : "assets/img/stock-img-01.png"
                                                        }
                                                        alt="img"
                                                    />
                                                </a>
                                                <a>{brand.name}</a>
                                            </div>
                                        </td>

                                        <td>{brand.description}</td>
                                        <td>{brand.created_at}</td>

                                        <td>
                                                <span className={`badge table-badge ${brand.active ? "bg-success" : "bg-danger"} fw-medium fs-10`}>
                                                    {brand.active ? "Active" : "Inactive"}
                                                </span>
                                        </td>

                                        <td className="action-table-data">
                                            <div className="edit-delete-action">
                                                <a
                                                    className="me-2 p-2"
                                                    href="#"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#edit-brand"
                                                    onClick={() => setSelectedBrand(brand)}
                                                >
                                                    <Edit size={18} />
                                                </a>
                                                <a className="p-2" href="#">
                                                    <Trash2 size={18} />
                                                </a>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </table>

                        {brands.length > 0 && (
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

            {/* MODALS */}
            <AddBrandModal
                onBrandAdded={(brand) =>
                    setBrands((prev) => [brand, ...prev])
                }
            />

            <EditBrandModal
                brand={selectedBrand}
                onBrandUpdated={(updated) =>
                    setBrands((prev) =>
                        prev.map((b) => (b.id === updated.id ? updated : b))
                    )
                }
            />
        </>
    );
}

export default Brands;

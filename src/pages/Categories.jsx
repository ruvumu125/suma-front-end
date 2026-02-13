import React, { useEffect, useState } from 'react';
import AddCategoryModal from "../components/category/AddCategoryModal.jsx";
import EditCategoryModal from "../components/category/EditCategoryModal.jsx";
import { Edit, Trash2, PlusCircle  } from "react-feather";
import api from "../api/api.jsx";
import TableSkeleton from "../components/skeletons/TableSkeleton.jsx";
import { API_BASE_URL } from "../config/env";
import Pagination from "../components/pagination/Pagination.jsx";

function Categories(props) {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState(null);

    // Pagination & search
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");

    const fetchCategories = async (page = 1, searchTerm = "") => {
        setLoading(true);
        try {
            const res = await api.get("/categories/paginated", {
                params: {
                    page,
                    per_page: perPage,
                    search: searchTerm
                }
            });
            console.log(res.data.data.categories);
            setCategories(res.data.data.categories);
            setCurrentPage(res.data.data.pagination.current_page);
            setTotalPages(res.data.data.pagination.total_pages);
        } catch (err) {
            console.error("Erreur fetch categories:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearch(value);
        fetchCategories(1, value); // reset page à 1 lors de la recherche
    };

    const handlePageChange = (page) => {
        fetchCategories(page, search);
    };

    return (
        <>
            <div className="page-header">
                <div className="add-item d-flex">
                    <div className="page-title">
                        <h4 className="fw-bold">Category</h4>
                        <h6>Manage your categories</h6>
                    </div>
                </div>
                <ul className="table-top-head">
                    <li><a data-bs-toggle="tooltip" data-bs-placement="top" title="Pdf"><img src="assets/img/pdf.svg" alt="img"/></a></li>
                    <li><a data-bs-toggle="tooltip" data-bs-placement="top" title="Excel"><img src="assets/img/excel.svg" alt="img"/></a></li>
                    <li><a data-bs-toggle="tooltip" data-bs-placement="top" title="Refresh"><i className="ti ti-refresh"></i></a></li>
                    <li><a data-bs-toggle="tooltip" data-bs-placement="top" title="Collapse" id="collapse-header"><i className="ti ti-chevron-up"></i></a></li>
                </ul>
                <div className="page-btn">
                    <a href="#" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#add-category">
                        <i className="ti ti-circle-plus me-1"></i>Add Category
                    </a>
                </div>
            </div>

            <div className="card">
                <div className="card-header d-flex align-items-center justify-content-between flex-wrap row-gap-3">
                    <div className="search-set">
                        <div className="searchinputs input-group">
                            <input type="text" placeholder="Search" value={search} onChange={handleSearchChange} />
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
                                <th>Image</th>
                                <th>Category</th>
                                <th>Description</th>
                                <th>Created on</th>
                                <th>Status</th>
                                <th className="no-sort"></th>
                            </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <TableSkeleton rows={5} />
                                ) : categories.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="text-center py-3">Aucune catégorie disponible</td>
                                    </tr>
                                ) : (
                                    categories.map(cat => (
                                        <tr key={cat.id}>
                                            <td>
                                                <img
                                                    className="avatar avatar-md me-2"
                                                    src={cat.image ? `${API_BASE_URL}/storage/category_images/${cat.image}` : "assets/img/stock-img-01.png"}
                                                    alt="product"
                                                />
                                            </td>
                                            <td>{cat.name}</td>
                                            <td>{cat.description}</td>
                                            <td>{cat.created_at}</td>
                                            <td>
                                                <span className={`badge ${cat.active ? "bg-success" : "bg-danger"} fw-medium fs-10`}
                                                >
                                                  {cat.active ? "active" : "inactive"}
                                                </span>

                                            </td>
                                            <td className="action-table-data">
                                                <div className="edit-delete-action">
                                                    <a
                                                        className="me-2 p-2"
                                                        href="#"
                                                        data-bs-toggle="modal"
                                                        data-bs-target="#edit-category"
                                                        onClick={() => setSelectedCategory(cat)}
                                                    >
                                                        <Edit size={18} color="#333" />
                                                    </a>
                                                    <a className="p-2" href="#" data-bs-toggle="modal" data-bs-target="#delete-modal">
                                                        <Trash2 size={18} color="#333" />
                                                    </a>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                        <br/>
                        {categories.length > 0 && (
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                        )}
                        <br/>
                    </div>
                </div>
            </div>

            {/* MODALS */}
            <AddCategoryModal
                onCategoryAdded={(res) => setCategories(prev => [res.data, ...prev])}
            />
            <EditCategoryModal
                category={selectedCategory}
                onCategoryUpdated={(updatedCat) =>
                    setCategories(prev => prev.map(cat => cat.id === updatedCat.id ? updatedCat : cat))
                }
            />
        </>
    );
}

export default Categories;

import React, {useEffect, useState} from 'react';
import api from "../api/api.jsx";
import TableSkeleton from "../components/skeletons/TableSkeleton.jsx";
import {API_BASE_URL} from "../config/env.js";
import {Edit, Trash2} from "react-feather";
import EditSubCategoryModal from "../components/subcategory/EditSubCategoryModal.jsx";
import ShowSubCatgoryAttributesModal from "../components/subcategory-attribute/ShowSubCatgoryAttributesModal.jsx";
import {useNavigate} from "react-router-dom";

function SubCategoryAttributes() {

    const navigate = useNavigate();
    const [subCategoryAttributes, setSubCategoryAttributes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSubCategoryAttribute, setSelectedSubCategoryAttribute] = useState(null);

    // Pagination & search
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");

    const fetchSubCategoryAttributes = async (page = 1, searchTerm = "") => {
        setLoading(true);
        try {
            const res = await api.get("/sub-category-attributes/paginated", {
                params: {
                    page,
                    per_page: perPage,
                    search: searchTerm
                }
            });
            console.log(res);
            setSubCategoryAttributes(res.data.data.sub_categories);
            setCurrentPage(res.data.data.pagination.current_page);
            setTotalPages(res.data.data.pagination.total_pages);
        } catch (err) {
            console.error("Erreur fetch categories:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubCategoryAttributes();
    }, []);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearch(value);
        fetchSubCategoryAttributes(1, value); // reset page à 1 lors de la recherche
    };

    const handlePageChange = (page) => {
        fetchSubCategoryAttributes(page, search);
    };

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
                                value=""
                                onChange=""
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
                                    <th>Sous-categorie</th>
                                    <th>Attributes</th>
                                    <th className="no-sort"></th>
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <TableSkeleton rows={5} />
                                ) : subCategoryAttributes.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="text-center py-3">Aucune sous-catégorie disponible</td>
                                    </tr>
                                ) : (
                                    subCategoryAttributes.map(cat => {

                                        const hasAttributes = cat.attributes && cat.attributes.length > 0;
                                        return (
                                            <tr key={cat.id}>

                                                <td>{cat.name}</td>
                                                <td>
                                                    <button
                                                        type="button"
                                                        data-bs-toggle={hasAttributes ? "modal" : undefined}
                                                        data-bs-target={hasAttributes ? "#show-subcategory-attributes" : undefined}
                                                        onClick={() => hasAttributes && setSelectedSubCategoryAttribute(cat)}
                                                        className="btn btn-soft-primary rounded-pill btn-sm"
                                                        disabled={!hasAttributes}
                                                        title={!hasAttributes ? "Aucun attribut disponible" : ""}
                                                    >
                                                        Attributes
                                                    </button>
                                                </td>
                                                <td className="action-table-data">
                                                    <div className="edit-delete-action">
                                                        <a
                                                            className="me-2 p-2"
                                                            onClick={() => navigate(`/subcategory-attribute-edit/${cat.id}`)}
                                                        >
                                                            <Edit size={18} color="#333"/>
                                                        </a>
                                                        <a className="p-2" href="#" data-bs-toggle="modal"
                                                           data-bs-target="#delete-modal">
                                                            <Trash2 size={18} color="#333"/>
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


                    </div>
                </div>
            </div>

            {/* SHOW SUBCATEGORY ATTRIBUTTES MODAL */}
            <ShowSubCatgoryAttributesModal
                subcategoryAttribute={selectedSubCategoryAttribute}
            />
        </>
    );
}

export default SubCategoryAttributes;
import React, {useEffect, useState} from 'react';
import Select from "react-select";
import reactSelectStyles from "../../styles/reactSelectStyles.jsx";

function ShowSubCatgoryAttributesModal({ subcategoryAttribute}) {

    const [subCategoryAttributes, setSubCategoryAttributes] = useState([]);

    /* =========================
       INIT FORM WITH DATA
    ========================= */
    useEffect(() => {
        if (subcategoryAttribute) {
            setSubCategoryAttributes(subcategoryAttribute.attributes);

        }
    }, [subcategoryAttribute]);

    return (
        <div className="modal fade" id="show-subcategory-attributes">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <div className="page-title">
                            <h4>Add Sub Category</h4>
                        </div>
                        <button
                            type="button"
                            className="close bg-danger text-white fs-16"
                            data-bs-dismiss="modal"
                        >
                            <span>&times;</span>
                        </button>
                    </div>
                    <div className="modal-body">
                        <div className="table-responsive dataview">
                            <table className="table dashboard-recent-products">
                                <thead className="thead-light">
                                    <tr>
                                        <th>Attributs</th>
                                        <th>Obligatoire</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        subCategoryAttributes.map(attr => (
                                            <tr>
                                                <td>{attr.name}</td>
                                                <td>
                                                    <span
                                                        className={`badge rounded-pill ${
                                                            attr.is_required ? "bg-soft-success" : "bg-soft-danger"
                                                        } fw-medium fs-10`}>
                                                    {attr.is_required ? "Oui" : "Non"}
                                                </span>
                                                </td>
                                            </tr>
                                        ))
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default ShowSubCatgoryAttributesModal;
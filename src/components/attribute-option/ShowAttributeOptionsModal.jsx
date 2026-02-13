import React, {useEffect, useState} from 'react';

function ShowAttributeOptionsModal({ attributeOption}) {

    const [attributeOptions, setAttributeOptions] = useState([]);
    const [attributeName, setAttributeName] = useState("");

    /* =========================
       INIT FORM WITH DATA
    ========================= */
    useEffect(() => {
        if (attributeOption) {
            setAttributeOptions(attributeOption.options);
            setAttributeName(attributeOption.name);

        }
    }, [attributeOption]);

    return (
        <div className="modal fade" id="show-subcategory-attributes">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <div className="page-title">
                            <h4>Liste d'options pour {attributeName}</h4>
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
                                    <th>Option</th>
                                    <th>Active</th>
                                </tr>
                                </thead>
                                <tbody>
                                {
                                    attributeOptions.map(opt => (
                                        <tr>
                                            <td>{opt.label}</td>
                                            <td>
                                                    <span
                                                        className={`badge rounded-pill ${
                                                            opt.is_active ? "bg-soft-success" : "bg-soft-danger"
                                                        } fw-medium fs-10`}>
                                                    {opt.is_active ? "Oui" : "Non"}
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

export default ShowAttributeOptionsModal;
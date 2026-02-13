const menu = [
    {
        label: "Dashboard",
        icon: "ti ti-layout-grid fs-16 me-2",
        paths: ["/products", "/product-add", "/product-edit"],
        children: [
            { label: "Overview", to: "/" },
            { label: "Sales summary", to: "/" }
        ]
    },
    {
        label: "Gestion Produits",
        icon: "ti ti-user-edit fs-16 me-2",
        paths: ["/categories", "/sub-categories"],
        children: [
            { label: "Catalogue produits", to: "/products" },
            { label: "Ajouter un produit", to: "/product-add" },
            { label: "Catégories", to: "/categories" },
            { label: "Sous-catégorie", to: "/sub-categories" },
            { label: "Marques", to: "/brands" },
            { label: "Promotions", to: "/" },
            { label: "Avis clients", to: "/" }
        ]
    }
];

export default menu;

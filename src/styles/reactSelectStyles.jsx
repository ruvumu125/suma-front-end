const reactSelectStyles = {
    control: (provided, state) => ({
        ...provided,
        borderColor: state.isFocused ? "#FE9F43" : "#ccc",
        boxShadow: state.isFocused ? "0 0 0 1px #FE9F43" : "none",
        "&:hover": { borderColor: "#FE9F43" },
        outline: "none",
    }),

    option: (provided, state) => {
        let backgroundColor = "#fff";
        let color = "#333";

        // 1️⃣ option hover (non sélectionnée) → ORANGE
        if (state.isFocused && !state.isSelected) {
            backgroundColor = "#FE9F43";
            color = "#fff";
        }

        // 2️⃣ option sélectionnée AU REPOS → ORANGE
        if (state.isSelected && !state.isFocused && !state.selectProps.menuIsOpen) {
            backgroundColor = "#FE9F43";
            color = "#fff";
        }

        // 3️⃣ option sélectionnée pendant hover ailleurs → GRIS
        if (state.isSelected && state.selectProps.menuIsOpen && !state.isFocused) {
            backgroundColor = "#f2f2f2";
            color = "#333";
        }

        // 4️⃣ option sélectionnée ET hover direct → GRIS
        if (state.isSelected && state.isFocused) {
            backgroundColor = "#f2f2f2";
            color = "#333";
        }

        return {
            ...provided,
            backgroundColor,
            color,
            cursor: "pointer",
            ":active": {
                backgroundColor,
            },
        };
    },

    singleValue: (provided) => ({
        ...provided,
        color: "#333",
    }),
};

export default reactSelectStyles;

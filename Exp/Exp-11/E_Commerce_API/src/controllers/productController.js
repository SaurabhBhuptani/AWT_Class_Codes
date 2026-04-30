const products = require("../data/products");

const getAllProducts = (req, res) => {
    try {
        let {
            search = "",
            category = "All",
            brand = "All",
            minPrice,
            maxPrice,
            sortBy = "id",
            order = "asc",
            page = 1,
            limit = 10,
        } = req.query;

        let filtered = [...products];

        if (search.trim()) {
            const q = search.toLowerCase();
            filtered = filtered.filter(
                (p) =>
                    p.name.toLowerCase().includes(q) ||
                    p.brand.toLowerCase().includes(q) ||
                    p.category.toLowerCase().includes(q) ||
                    p.description.toLowerCase().includes(q)
            );
        }

        if (category !== "All") {
            filtered = filtered.filter((p) => p.category === category);
        }

        if (brand !== "All") {
            filtered = filtered.filter((p) => p.brand === brand);
        }

        if (minPrice !== undefined && minPrice !== "") {
            filtered = filtered.filter((p) => p.price >= Number(minPrice));
        }

        if (maxPrice !== undefined && maxPrice !== "") {
            filtered = filtered.filter((p) => p.price <= Number(maxPrice));
        }

        filtered.sort((a, b) => {
            let aValue = a[sortBy];
            let bValue = b[sortBy];

            if (typeof aValue === "string") aValue = aValue.toLowerCase();
            if (typeof bValue === "string") bValue = bValue.toLowerCase();

            if (aValue < bValue) return order === "asc" ? -1 : 1;
            if (aValue > bValue) return order === "asc" ? 1 : -1;
            return 0;
        });

        const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
        const limitNumber = Math.max(parseInt(limit, 10) || 10, 1);
        const startIndex = (pageNumber - 1) * limitNumber;
        const endIndex = startIndex + limitNumber;

        const paginated = filtered.slice(startIndex, endIndex);

        return res.status(200).json({
            success: true,
            total: filtered.length,
            page: pageNumber,
            limit: limitNumber,
            results: paginated.length,
            data: paginated,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch products",
            error: error.message,
        });
    }
};

const getProductById = (req, res) => {
    try {
        const id = Number(req.params.id);
        const product = products.find((p) => p.id === id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: product,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch product",
            error: error.message,
        });
    }
};

const getCategories = (req, res) => {
    const categories = ["All", ...new Set(products.map((p) => p.category))];

    return res.status(200).json({
        success: true,
        data: categories,
    });
};

const getBrands = (req, res) => {
    const brands = ["All", ...new Set(products.map((p) => p.brand))];

    return res.status(200).json({
        success: true,
        data: brands,
    });
};

module.exports = {
    getAllProducts,
    getProductById,
    getCategories,
    getBrands,
};
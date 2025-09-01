import prisma from "../libs/prisma.js";


//Post http;//localhost:3000/products
export const createProduct = async (req, res) => {
    const { product_name, product_type, price, unit } = req.body
    try {
        const product = await prisma.product.create({
            data: {
                product_name,
                product_type,
                price,
                unit
            }
        })
        res.status(201).json(product)
    } catch (error) {
        console.error("Error creating product:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}

// PUT http://localhost:3000/produts/3
export const updateProduct = async (req, res) => {
    const { id } = req.params
    const { product_name, product_type, price, unit } = req.body
    try {
        const product = await prisma.product.update({
            where: { id: Number(id) },
            data: {
                product_name,
                product_type,
                price,
                unit
            }
        })
        res.json(product)
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: "Product not found" })
        }
        console.error("Error updating product:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}

// GET http://localhost:3000/products
export const getProducts = async (req, res) => {
    try {
        const products = await prisma.product.findMany()
        res.json(products)
    } catch (error) {
        console.error("Error fetching products:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}

// GET http://localhost:3000/products/3
export const getProduct = async (req, res) => {
    const { id } = req.params
    try {
        const product = await prisma.book.findUnique({
            where: { id: Number(id) }
        })
        if (!product) {
            return res.status(404).json({ error: "Product not found" })
        }
        res.json(product)
    } catch (error) {
        console.error("Error fetching product by ID:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}

// DELETE http://localhost:3000/products/3
export const deleteProduct = async (req, res) => {
    const { id } = req.params
    try {
        await prisma.product.delete({
            where: { id: Number(id) }
        })
        res.json({ message: "Product deleted successfully" })
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: "Product not found" })
        }
        console.error("Error deleting product:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}
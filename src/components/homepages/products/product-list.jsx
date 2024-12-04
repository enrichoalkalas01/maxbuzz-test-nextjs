"use client";

import React, { useEffect, useState } from "react";

import ProductCard from "./product-card";

import { getListData } from "@/utils/api/products";
import { useShopStore } from "@/utils/stores/shop";

const ProductList = () => {
    const [products, setProducts] = useState([
        {
            image: "https://via.placeholder.com/150",
            name: "Zenbook Pro 14 Duo OLED (UX8402, 11th Gen Intel)",
            price: 1854,
            oldPrice: 1914,
            rating: 5.0,
            sold: 120,
        },
        {
            image: "https://via.placeholder.com/150",
            name: "Vivobook S 16X OLED (M5602, AMD Ryzen 5000)",
            price: 1439,
            oldPrice: 1510,
            rating: 4.8,
            sold: 50,
        },
        {
            image: "https://via.placeholder.com/150",
            name: "Vivobook 13 Slate OLED (T3300, 11th Gen Intel)",
            price: 575,
            oldPrice: 580,
            rating: 4.8,
            sold: 24,
        },
        {
            image: "https://via.placeholder.com/150",
            name: "Zenbook Pro 16X OLED (UX7602, 11th Gen Intel)",
            price: 2237,
            oldPrice: 2340,
            rating: 4.7,
            sold: 80,
        },
    ]);
    const [isLoading, setIsLoading] = useState(true);
    const { pagination } = useShopStore();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setIsLoading(true);
                const data = await getListData({
                    page: pagination.page,
                    size: pagination.size,
                });
                console.log(data);
                setProducts(data.data || []);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, [pagination.page, pagination.size]);

    return (
        <div className="w-full grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 sm:gap-4 md:gap-4 lg:gap-5 xl:gap-6">
            {isLoading ? (
                <p>Loading products...</p>
            ) : products.length === 0 ? (
                <p>No products found.</p>
            ) : (
                products?.map((product, index) => (
                    <ProductCard
                        key={index}
                        image={
                            product?.image || "https://via.placeholder.com/150"
                        }
                        name={product?.name}
                        price={product.price}
                        oldPrice={product?.oldprice}
                        rating={product?.rating}
                        sold={product?.sold}
                    />
                ))
            )}
        </div>
    );
};

export default ProductList;

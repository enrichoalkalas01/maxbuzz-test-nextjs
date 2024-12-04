"use client";

import React, { useEffect, useState } from "react";

import ProductCard from "./product-card";

import { getListData } from "@/utils/api/products";
import { useShopStore } from "@/utils/stores/shop";

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const { pagination, query, queryTrigger, setQueryTrigger } = useShopStore();

    const fetchProducts = async () => {
        try {
            setIsLoading(true);
            const data = await getListData({
                page: pagination.page,
                size: pagination.size,
                query: query,
            });
            console.log(data);
            setProducts(data.data || []);
        } catch (error) {
            console.error("Error fetching products:", error);
        } finally {
            setIsLoading(false);
            setQueryTrigger(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [pagination.page, pagination.size]);

    useEffect(() => {
        if (queryTrigger) {
            fetchProducts();
            setQueryTrigger(false); // Reset queryTrigger setelah fetch selesai
        }
    }, [queryTrigger]);

    return (
        <>
            {isLoading ? (
                <div className="w-full flex justify-center">
                    <p>Loading products...</p>
                </div>
            ) : products.length === 0 ? (
                <div className="w-full flex justify-center">
                    <p>No products found.</p>
                </div>
            ) : (
                <div className="w-full grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 sm:gap-4 md:gap-4 lg:gap-5 xl:gap-6">
                    {products?.map((product, index) => (
                        <ProductCard
                            key={index}
                            id={product.id}
                            image={
                                product?.image ||
                                "https://via.placeholder.com/150"
                            }
                            name={product?.name}
                            price={product.price}
                            oldPrice={product?.oldprice}
                            rating={product?.rating}
                            sold={product?.sold}
                        />
                    ))}
                </div>
            )}
        </>
    );
};

export default ProductList;

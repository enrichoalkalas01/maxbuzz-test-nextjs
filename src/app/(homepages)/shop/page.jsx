"use client";

import ProductList from "@/components/homepages/products/product-list";
import ProductPagination from "@/components/homepages/products/product-pagination";

export default function Page() {
    return (
        <>
            <section className="w-full">
                <div className="w-full">
                    <ProductList />
                </div>
                <div className="pt-6">
                    <ProductPagination />
                </div>
            </section>
        </>
    );
}

"use client";

import ProductList from "@/components/homepages/products/product-list";
import ProductPagination from "@/components/homepages/products/product-pagination";

export default function Page() {
    return (
        <>
            <section className="w-full pt-6">
                <div className="w-full">
                    <ProductList />
                </div>
                <div className="pt-10 w-full flex justify-center">
                    <ProductPagination />
                </div>
            </section>
        </>
    );
}

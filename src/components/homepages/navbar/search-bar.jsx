"use client";

import React from "react";
import { Input } from "@/components/shadcn/ui/input";
import { Button } from "@/components/shadcn/ui/button";
import { FormWrapper } from "@/components/generals/wrappers/form-wrapper";
import { useForm } from "react-hook-form";
import { Search } from "lucide-react";

import { useShopStore } from "@/utils/stores/shop";

const SearchBar = () => {
    const { query, setQuery, setQueryTrigger } = useShopStore();

    return (
        <section className="w-full">
            <div className="w-full flex items-center border space-x-2 rounded-full px-3 py-2">
                <Input
                    value={query}
                    onChange={(e) => setQuery({ query: e.target.value })}
                    placeholder="Search..."
                    className="flex-1 border-none focus:ring-0 outline-inherit focus:outline-0 pl-4 rounded-l-full rounded-r-full shadow-none "
                />

                <Button
                    variant="default"
                    className="rounded-tr-full rounded-br-full rounded-tl-full rounded-bl-full py-2"
                    onClick={() => setQueryTrigger(true)}
                >
                    <Search />
                    <span>Search</span>
                </Button>
            </div>
        </section>
    );
};

export default SearchBar;

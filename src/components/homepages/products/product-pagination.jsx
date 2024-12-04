"use client";

import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
} from "lucide-react";

import { Button } from "@/components/shadcn/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/shadcn/ui/select";

import { useShopStore } from "@/utils/stores/shop";

export default function ProductPagination({ table }) {
    const pageSize = [1, 3, 5, 10, 20, 30, 40, 50];
    const { pagination, setPagination } = useShopStore();

    console.log(pagination);

    return (
        <>
            <div className="flex items-center justify-between px-2">
                <div className="flex-1 text-sm text-muted-foreground"></div>
                <div className="flex items-center space-x-6 lg:space-x-8">
                    <div className="flex items-center space-x-2">
                        <p className="text-sm font-medium">
                            Show data per page
                        </p>
                        <Select
                            value={`${pagination.size}`}
                            onValueChange={(value) => {
                                setPagination({
                                    page: pagination.page,
                                    size: Number(value),
                                });
                            }}
                        >
                            <SelectTrigger className="h-8 w-[70px]">
                                <SelectValue placeholder={pagination.size} />
                            </SelectTrigger>
                            <SelectContent side="top">
                                {pageSize.map((pageSize) => (
                                    <SelectItem
                                        key={pageSize}
                                        value={`${pageSize}`}
                                    >
                                        {pageSize}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex w-[100px] items-center justify-center text-sm font-medium">
                        Page {pagination.page} of 10
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button
                            variant="outline"
                            className="hidden h-8 w-8 p-0 lg:flex"
                            onClick={() =>
                                setPagination({
                                    page:
                                        pagination.page > 1
                                            ? pagination.page - 1
                                            : pagination.page,
                                    size: pagination.size,
                                })
                            }
                            disabled={!table?.getCanPreviousPage()}
                        >
                            <span className="sr-only">Go to first page</span>
                            <ChevronsLeft />
                        </Button>
                        <Button
                            variant="outline"
                            className="h-8 w-8 p-0"
                            onClick={() =>
                                setPagination({
                                    page:
                                        pagination.page > 1
                                            ? pagination.page - 1
                                            : pagination.page,
                                    size: pagination.size,
                                })
                            }
                            disabled={!table?.getCanPreviousPage()}
                        >
                            <span className="sr-only">Go to previous page</span>
                            <ChevronLeft />
                        </Button>
                        <Button
                            variant="outline"
                            className="h-8 w-8 p-0"
                            onClick={() =>
                                setPagination({
                                    page:
                                        pagination.page > 1
                                            ? pagination.page + 1
                                            : pagination.page,
                                    size: pagination.size,
                                })
                            }
                            disabled={!table?.getCanNextPage()}
                        >
                            <span className="sr-only">Go to next page</span>
                            <ChevronRight />
                        </Button>
                        <Button
                            variant="outline"
                            className="hidden h-8 w-8 p-0 lg:flex"
                            onClick={() =>
                                setPagination({
                                    page:
                                        pagination.page > 1
                                            ? pagination.page + 1
                                            : pagination.page,
                                    size: pagination.size,
                                })
                            }
                            disabled={!table?.getCanNextPage()}
                        >
                            <span className="sr-only">Go to last page</span>
                            <ChevronsRight />
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}

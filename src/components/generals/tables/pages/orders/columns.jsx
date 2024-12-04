"use client";

import { Badge } from "@/components/shadcn/ui/badge";
import { Checkbox } from "@/components/shadcn/ui/checkbox";

import { DataTableColumnHeader } from "@/components/generals/tables/components/data-table-column-header";
import { TableRowActions } from "./table-row-actions";
import { formattedDate } from "@/utils/tools/date";

export const columns = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) =>
                    table.toggleAllPageRowsSelected(!!value)
                }
                aria-label="Select all"
                className="translate-y-[2px]"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
                className="translate-y-[2px]"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "customer_name",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Customer Name" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex space-x-2">
                    <span className="max-w-[500px] truncate font-medium">
                        {row.original.user.username}
                    </span>
                </div>
            );
        },
    },
    {
        accessorKey: "customer_email",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Customer Email" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex space-x-2">
                    <span className="max-w-[500px] truncate font-medium">
                        {row.original.user.email}
                    </span>
                </div>
            );
        },
    },
    {
        accessorKey: "product",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Product ID" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex space-x-2">
                    <span className="max-w-[500px] truncate font-medium">
                        ID : {row.original.product.id} - Product Name :{" "}
                        {row.original.product.name}
                    </span>
                </div>
            );
        },
    },
    {
        accessorKey: "order_status",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Order Status" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex space-x-2">
                    <span className="max-w-[500px] truncate font-medium">
                        <Badge variant={"default"}>
                            {row.getValue("order_status") === "ordered"
                                ? "Ordered"
                                : "other"}
                        </Badge>
                    </span>
                </div>
            );
        },
    },
    {
        accessorKey: "created_at",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Order Date" />
        ),
        cell: ({ row }) => {
            return (
                <div className="flex space-x-2">
                    <span className="max-w-[500px] truncate font-medium">
                        {formattedDate({ isoDate: row.getValue("created_at") })}
                    </span>
                </div>
            );
        },
    },
    {
        id: "actions",
        cell: (table) => <TableRowActions table={table} />,
    },
];

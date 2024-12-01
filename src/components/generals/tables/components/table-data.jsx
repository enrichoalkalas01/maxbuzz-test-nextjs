// Instal dependensi
// npm install @tanstack/react-table

import React, { useMemo } from "react";
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getSortedRowModel,
    flexRender,
} from "@tanstack/react-table";

const TableComponent = () => {
    // Data sampel
    const data = useMemo(
        () => [
            { id: 1, name: "John", age: 28 },
            { id: 2, name: "Jane", age: 34 },
            { id: 3, name: "Alice", age: 22 },
            { id: 4, name: "Bob", age: 40 },
        ],
        []
    );

    // Definisi kolom
    const columns = useMemo(
        () => [
            {
                accessorKey: "id",
                header: "ID",
            },
            {
                accessorKey: "name",
                header: "Name",
                cell: (info) => info.getValue(),
                footer: (info) => info.column.id,
            },
            {
                accessorKey: "age",
                header: "Age",
                cell: (info) => info.getValue(),
                footer: (info) => info.column.id,
            },
        ],
        []
    );

    // Inisialisasi tabel
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    return (
        <table>
            <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                            <th key={header.id}>
                                {header.isPlaceholder
                                    ? null
                                    : flexRender(
                                          header.column.columnDef.header,
                                          header.getContext()
                                      )}
                                <button
                                    onClick={header.column.getToggleSortingHandler()}
                                >
                                    {header.column.getIsSorted()
                                        ? header.column.getIsSorted() === "desc"
                                            ? " 🔽"
                                            : " 🔼"
                                        : " ↕️"}
                                </button>
                            </th>
                        ))}
                    </tr>
                ))}
                <tr>
                    {table
                        .getHeaderGroups()
                        .map((headerGroup) =>
                            headerGroup.headers.map((header) => (
                                <th key={header.id}>
                                    {header.column.getCanFilter() ? (
                                        <input
                                            value={
                                                header.column.getFilterValue() ||
                                                ""
                                            }
                                            onChange={(e) =>
                                                header.column.setFilterValue(
                                                    e.target.value
                                                )
                                            }
                                            placeholder={`Search ${header.column.id}...`}
                                        />
                                    ) : null}
                                </th>
                            ))
                        )}
                </tr>
            </thead>
            <tbody>
                {table.getRowModel().rows.map((row) => (
                    <tr key={row.id}>
                        {row.getVisibleCells().map((cell) => (
                            <td key={cell.id}>
                                {flexRender(
                                    cell.column.columnDef.cell,
                                    cell.getContext()
                                )}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default TableComponent;

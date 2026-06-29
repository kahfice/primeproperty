"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { ArrowUpDown, Eye, Pencil, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatRupiah, getTipeLabel } from "@/lib/utils";
import StatusBadge from "@/components/agent/status-badge";
import { DEFAULT_PAGE_SIZE, PAGE_SIZES } from "@/lib/constants";

interface PropertyTableProps {
  data: Property[];
  userRole: string;
  onDelete?: (property: Property) => void;
}

export default function PropertyTable({ data, userRole, onDelete }: PropertyTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const columns = useMemo<ColumnDef<Property>[]>(
    () => [
      {
        accessorKey: "nama_property",
        header: ({ column }) => (
          <button
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="flex items-center gap-1 font-semibold hover:text-accent-gold transition-colors"
          >
            Nama
            <ArrowUpDown size={14} />
          </button>
        ),
        cell: ({ row }) => (
          <div>
            <Link
              href={`/agent/property/${row.original.id}`}
              className="font-medium text-primary-black hover:text-accent-gold transition-colors"
            >
              {row.original.nama_property}
            </Link>
            {row.original.unit && (
              <span className="text-xs text-dark-gray ml-1.5">({row.original.unit})</span>
            )}
          </div>
        ),
      },
      {
        accessorKey: "group_name",
        header: "Group",
        cell: ({ row }) => (
          <span className="text-sm text-dark-gray">
            {row.original.group_name || "-"}
          </span>
        ),
      },
      {
        id: "dimensi",
        header: "L x P",
        cell: ({ row }) => (
          <span className="text-sm whitespace-nowrap">
            {row.original.lebar} x {row.original.panjang}
          </span>
        ),
      },
      {
        accessorKey: "hadap",
        header: "Hadap",
        cell: ({ row }) => (
          <span className="text-sm">{row.original.hadap.join(", ")}</span>
        ),
      },
      {
        accessorKey: "tipe",
        header: "Tipe",
        cell: ({ row }) => (
          <span className="text-sm font-medium">{getTipeLabel(row.original.tipe)}</span>
        ),
      },
      {
        accessorKey: "tingkat",
        header: "Tingkat",
        cell: ({ row }) => (
          <span className="text-sm">{row.original.tingkat}</span>
        ),
      },
      {
        accessorKey: "price",
        header: ({ column }) => (
          <button
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="flex items-center gap-1 font-semibold hover:text-accent-gold transition-colors"
          >
            Harga
            <ArrowUpDown size={14} />
          </button>
        ),
        cell: ({ row }) => (
          <span className="text-sm font-semibold text-accent-gold-dark whitespace-nowrap">
            {formatRupiah(row.original.price)}
          </span>
        ),
      },
      {
        accessorKey: "carport",
        header: "Carport",
        cell: ({ row }) => (
          <span className={`text-sm ${row.original.carport ? "text-status-in-stock" : "text-dark-gray"}`}>
            {row.original.carport ? "Ya" : "Tidak"}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: ({ column }) => (
          <button
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="flex items-center gap-1 font-semibold hover:text-accent-gold transition-colors"
          >
            Status
            <ArrowUpDown size={14} />
          </button>
        ),
        cell: ({ row }) => <StatusBadge status={row.original.status} type="status" />,
      },
      {
        accessorKey: "siap",
        header: "Siap",
        cell: ({ row }) => <StatusBadge status={row.original.siap} type="siap" />,
      },
      {
        accessorKey: "kawasan",
        header: "Kawasan",
        cell: ({ row }) => (
          <div className="flex flex-wrap gap-1">
            {row.original.kawasan.map((k) => (
              <span
                key={k}
                className="text-xs px-2 py-0.5 rounded-full bg-soft-gray text-dark-gray"
              >
                {k}
              </span>
            ))}
          </div>
        ),
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => (
          <div className="flex items-center gap-1">
            <Link
              href={`/agent/property/${row.original.id}`}
              className="p-1.5 text-dark-gray hover:text-accent-gold hover:bg-accent-gold/5 rounded-lg transition-all"
              title="Lihat Detail"
            >
              <Eye size={16} />
            </Link>
            {userRole === "superadmin" && (
              <>
                <Link
                  href={`/agent/property/${row.original.id}/edit`}
                  className="p-1.5 text-dark-gray hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                  title="Edit"
                >
                  <Pencil size={16} />
                </Link>
                <button
                  onClick={() => onDelete?.(row.original)}
                  className="p-1.5 text-dark-gray hover:text-accent-red hover:bg-accent-red/5 rounded-lg transition-all"
                  title="Hapus"
                >
                  <Trash2 size={16} />
                </button>
              </>
            )}
          </div>
        ),
      },
    ],
    [userRole, onDelete]
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageSize },
    },
  });

  return (
    <div className="space-y-4">
      {/* Table */}
      <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id} className="border-b border-border bg-soft-gray">
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-4 py-3 text-left text-xs font-semibold text-dark-gray uppercase tracking-wider whitespace-nowrap"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-border/50 hover:bg-accent-gold/3 transition-colors duration-150"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-4 py-16 text-center text-dark-gray"
                  >
                    Tidak ada properti ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-sm text-dark-gray">
          <span>
            Menampilkan {table.getRowModel().rows.length} dari {data.length} properti
          </span>
          <select
            value={pageSize}
            onChange={(e) => {
              const size = Number(e.target.value);
              setPageSize(size);
              table.setPageSize(size);
            }}
            className="px-2 py-1 rounded-lg border border-border bg-white text-sm focus:outline-none focus:border-accent-gold"
          >
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size} / halaman
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="p-2 rounded-lg border border-border hover:border-accent-gold/30 hover:bg-accent-gold/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-sm text-dark-gray px-3">
            Halaman {table.getState().pagination.pageIndex + 1} dari {table.getPageCount() || 1}
          </span>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="p-2 rounded-lg border border-border hover:border-accent-gold/30 hover:bg-accent-gold/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

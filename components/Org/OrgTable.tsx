import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useMemo, useState, useCallback } from "react"
import { EllipsisIcon , Settings2 , FunnelX} from "lucide-react"
import {
  type ColumnDef,
  createColumnHelper,
  createCoreRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  type PaginationState,
  type SortingState,
  ReactTable,
  useTable,
} from "@tanstack/react-table"
import { DataGrid, DataGridContainer, dataGridFeatures } from "@/components/reui/data-grid/data-grid"
import { DataGridColumnVisibility } from "@/components/reui/data-grid/data-grid-column-visibility"
import { DataGridColumnHeader } from "@/components/reui/data-grid/data-grid-column-header"
import { DataGridTable } from "@/components/reui/data-grid/data-grid-table"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { DataGridPagination } from "@/components/reui/data-grid/data-grid-pagination"
import { DataGridTableRowSelect, DataGridTableRowSelectAll, } from "@/components/reui/data-grid/data-grid-table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu"
import { Filters, type Filter, type FilterFieldConfig } from "@/components/reui/filters/filters"
import { Input } from "@/components/ui/input"
import { DataGridTableDnd } from "@/components/reui/data-grid/data-grid-table-dnd";

export const organizationData: OrganizationData[] = [{
  iD: 1,
  projects: null,
  members: null
}, {
  iD: 2,
  projects: null,
  members: null
}, {
  iD: 3,
  projects: null,
  members: null
}, {
  iD: 4,
  projects: null,
  members: null
}, {
  iD: 5,
  projects: null,
  members: null
}, {
  iD: 6,
  projects: null,
  members: null
}, {
  iD: 7,
  projects: null,
  members: null
}, {
  iD: 8,
  projects: null,
  members: null
}, {
  iD: 9,
  projects: null,
  members: null
}, {
  iD: 10,
  projects: null,
  members: null
}, {
  iD: 11,
  projects: null,
  members: null
}, {
  iD: 12,
  projects: null,
  members: null
}];

// Row actions component
function RowActions({
  row: _row
}: {
  row: any
}) {
  return (<DropdownMenu>
			<DropdownMenuTrigger 
      render={
        		<div className="flex justify-end">
					<Button
						size="icon"
						variant="ghost"
						className="shadow-none"
						aria-label="Edit item"
					>
						<EllipsisIcon size={16} aria-hidden="true" />
					</Button>
				</div>
      }
      >

			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuGroup>
					<DropdownMenuItem>
						<span>Edit</span>
						<DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
					</DropdownMenuItem>
					<DropdownMenuItem>
						<span>Duplicate</span>
						<DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
					</DropdownMenuItem>
				</DropdownMenuGroup>
				<DropdownMenuSeparator />
				<DropdownMenuGroup>
					<DropdownMenuItem>
						<span>Archive</span>
						<DropdownMenuShortcut>⌘A</DropdownMenuShortcut>
					</DropdownMenuItem>
				</DropdownMenuGroup>
				<DropdownMenuSeparator />
				<DropdownMenuItem className="text-destructive focus:text-destructive">
					<span>Delete</span>
					<DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>);
}
export interface OrganizationData {
  iD: number;
  projects: any[] | null;
  members: any[] | null;
}


export default function OrganizationTable() {
  const [pagination, setPagination] = useState < PaginationState > ({
    pageIndex: 0,
    pageSize: 10,
  });
  const [sorting, setSorting] = useState < SortingState > ([]);
  const [filters, setFilters] = useState < Filter[] > ([]);
  const [expandedArrayRows, setExpandedArrayRows] = useState < Set < string >> (new Set());
  const handleToggleArrayExpand = useCallback((columnId: string, rowId: string) => {
    setExpandedArrayRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(rowId)) {
        newSet.delete(rowId);
      } else {
        newSet.add(rowId);
      }
      return newSet;
    });
  }, []);
  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const {
      active,
      over
    } = event;
    if (active && over && active.id !== over.id) {
      setColumnOrder((columnOrder) => {
        const oldIndex = columnOrder.indexOf(active.id as string);
        const newIndex = columnOrder.indexOf(over.id as string);
        return arrayMove(columnOrder, oldIndex, newIndex);
      });
    }
  }, []);
  const columnHelper = createColumnHelper < OrganizationData > ()
  const columns = [
    columnHelper.display({
      id: 'select',
      header: () => <DataGridTableRowSelectAll />,
      cell: ({
        row
      }) => <DataGridTableRowSelect row={row} />,
      size: 35,
      enableSorting: false,
      enableHiding: false,
      enableResizing: false,
      enablePinning: false,
    }),
    columnHelper.accessor('iD', {
      header: ({
        column
      }) => <DataGridColumnHeader title="ID" column={column} />,
      cell: ({
        getValue
      }) => <div>{getValue().toLocaleString()}</div>,
      size: 180,
      enableSorting: true,
      enableHiding: true,
      enableResizing: true,
      enablePinning: true,
      filterFn: (row, columnId, filterValue) => {
        if (!filterValue) return true;
        const [min, max] = filterValue;
        const value = Number(row.getValue(columnId));
        return value >= min && value <= max;
      },
    }),
    columnHelper.accessor('projects', {
      header: ({
        column
      }) => <DataGridColumnHeader title="Projects" column={column} />,
      cell: ({
        getValue
      }) => <div className="flex flex-wrap gap-1">
				{(getValue() ?? []).slice(0,2).map((item, index) => {
					const colors = ["border-blue-500", "border-green-500", "border-yellow-500", "border-purple-500", "border-pink-500", "border-indigo-500", "border-red-500", "border-orange-500", "border-teal-500", "border-cyan-500"];
					const colorIndex = index % colors.length;
					return <Badge key={index} variant="outline" className={`text-xs ${colors[colorIndex]}`}>{String(item)}</Badge>;
				})}
				{(getValue() ?? []).length > 2 && <Badge variant="outline" className="text-xs">+{(getValue() ?? []).length - 2}</Badge>}
			</div>,
      size: 180,
      enableSorting: true,
      enableHiding: true,
      enableResizing: true,
      enablePinning: true,
    }),
    columnHelper.accessor('members', {
      header: ({
        column
      }) => <DataGridColumnHeader title="Members" column={column} />,
      cell: ({
        getValue
      }) => <div className="flex flex-wrap gap-1">
				{(getValue() ?? []).slice(0,2).map((item, index) => {
					const colors = ["border-blue-500", "border-green-500", "border-yellow-500", "border-purple-500", "border-pink-500", "border-indigo-500", "border-red-500", "border-orange-500", "border-teal-500", "border-cyan-500"];
					const colorIndex = index % colors.length;
					return <Badge key={index} variant="outline" className={`text-xs ${colors[colorIndex]}`}>{String(item)}</Badge>;
				})}
				{(getValue() ?? []).length > 2 && <Badge variant="outline" className="text-xs">+{(getValue() ?? []).length - 2}</Badge>}
			</div>,
      size: 180,
      enableSorting: true,
      enableHiding: true,
      enableResizing: true,
      enablePinning: true,
    }),
    columnHelper.display({
      id: 'actions',
      header: () => <span className="sr-only">Actions</span>,
      cell: ({
        row
      }) => <RowActions row={row} />,
      size: 60,
      enableHiding: false,
      enableSorting: false,
      enableResizing: false,
      enablePinning: false,
    })
  ]
  const filterFields = useMemo < FilterFieldConfig[] > (() => [{
    key: "iD",
    label: "iD",
    type: "number",
    placeholder: "Filter by id..."
  }, {
    key: "projects",
    label: "projects",
    type: "multiselect",
    placeholder: "Filter by projects...",
    options: [],
    searchable: true,
    className: "w-[200px]"
  }, {
    key: "members",
    label: "members",
    type: "multiselect",
    placeholder: "Filter by members...",
    options: [],
    searchable: true,
    className: "w-[200px]"
  }], []);

  // Apply filters to data
  const filteredData = useMemo(() => {
    const data = organizationData;
    let filtered = [...data];
    // Filter out empty filters before applying
    const activeFilters = filters.filter((filter) => {
      const {
        operator,
        values
      } = filter;
      // Empty and not_empty operators don't require values
      if (operator === "empty" || operator === "not_empty") return true;
      // Check if filter has meaningful values
      if (!values || values.length === 0) return false;
      // For text/string values, check if they're not empty strings
      if (values.every((value) => typeof value === "string" && value.trim() === "")) return false;
      // For number values, check if they're not null/undefined
      if (values.every((value) => value === null || value === undefined)) return false;
      // For arrays, check if they're not empty
      if (values.every((value) => Array.isArray(value) && value.length === 0)) return false;
      return true;
    });
    activeFilters.forEach((filter) => {
      const {
        field,
        operator,
        values
      } = filter;
      filtered = filtered.filter((item) => {
        const fieldValue = item[field as keyof OrganizationData];
        switch (operator) {
          case "is_any_of":
            if (Array.isArray(fieldValue)) {
              return values.some((selectedValue) => fieldValue.includes(String(selectedValue)));
            }
            return values.some((value) => String(value) === String(fieldValue));
          case "is_not_any_of":
            if (Array.isArray(fieldValue)) {
              return !values.some((selectedValue) => fieldValue.includes(String(selectedValue)));
            }
            return !values.some((value) => String(value) === String(fieldValue));
          case "includes_all":
            if (Array.isArray(fieldValue)) {
              return values.every((selectedValue) => fieldValue.includes(String(selectedValue)));
            }
            return false;
          case "excludes_all":
            if (Array.isArray(fieldValue)) {
              return !values.some((selectedValue) => fieldValue.includes(String(selectedValue)));
            }
            return true;
          case "equals":
            return String(fieldValue) === String(values[0]);
          case "not_equals":
            return String(fieldValue) !== String(values[0]);
          case "greater_than":
            return Number(fieldValue) > Number(values[0]);
          case "less_than":
            return Number(fieldValue) < Number(values[0]);
          case "greater_than_or_equal":
            return Number(fieldValue) >= Number(values[0]);
          case "less_than_or_equal":
            return Number(fieldValue) <= Number(values[0]);
          case "between":
            if (values.length >= 2) {
              const min = Number(values[0]);
              const max = Number(values[1]);
              return Number(fieldValue) >= min && Number(fieldValue) <= max;
            }
            return true;
          case "not_between":
            if (values.length >= 2) {
              const min = Number(values[0]);
              const max = Number(values[1]);
              return Number(fieldValue) < min || Number(fieldValue) > max;
            }
            return true;
          case "empty":
            return fieldValue === null || fieldValue === undefined || String(fieldValue).trim() === "";
          case "not_empty":
            return fieldValue !== null && fieldValue !== undefined && String(fieldValue).trim() !== "";
          default:
            return true;
        }
      });
    });
    return filtered;
  }, [filters, organizationData]);
  const handleFiltersChange = useCallback((filters: Filter[]) => {
    setFilters(filters);
    setPagination((prev) => ({
      ...prev,
      pageIndex: 0
    }));
  }, []);
  const table = useTable({
    features: dataGridFeatures,
    columns,
    data: filteredData,
    pageCount: Math.ceil((filteredData?.length || 0) / pagination.pageSize),
    state: {
      pagination,
      sorting,
    },
    enableSorting: true,
    enableSortingRemoval: false,
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    getCoreRowModel: createCoreRowModel(),
    getPaginationRowModel: createPaginatedRowModel(),
    getSortedRowModel: createSortedRowModel(),
  });


console.log("Table visibility debug:", {
  state: table.state,
  visibilityAtom: table.atoms.columnVisibility?.get(),
  columns: table.getAllColumns().map((column) => ({
    id: column.id,
    getCanHide: typeof column.getCanHide,
    getIsVisible: typeof column.getIsVisible,
    toggleVisibility: typeof column.toggleVisibility,
  })),
});

  return (<DataGrid table={table} recordCount={filteredData?.length || 0} tableLayout={{ rowBorder: true, headerBorder: true, width: "fixed", columnsDraggable: true, columnsResizable: true, columnsPinnable: true, columnsVisibility: true }}>
			<div className="w-full space-y-2.5">
			
					<div>
						<Input
							className="peer min-w-60 h-8"
							value={(table.state.globalFilter ?? "") as string}
							onChange={(e) => table.setGlobalFilter(e.target.value)}
							placeholder="Search all columns..."
							type="text"
							aria-label="Search all columns"
						/>
					</div>
					
					<div className="flex items-center gap-3">
						<DataGridColumnVisibility
							table={table}
							trigger={<Button variant="outline" size='sm'><Settings2 />View</Button>}
						/>
					</div>
					
			<div className="flex-1"><Filters
					filters={filters}
					fields={filterFields}
					variant="outline"
					onChange={handleFiltersChange}
				/></div>
				{filters.length > 0 && (
					<Button variant="outline" onClick={() => setFilters([])}>
						<FunnelX /> Clear
					</Button>
				)}
				<DataGridContainer>
					<ScrollArea>
						<DataGridTableDnd handleDragEnd={handleDragEnd} />
						<ScrollBar orientation="horizontal" />
					</ScrollArea>
				</DataGridContainer>
				<DataGridPagination />
			</div>
		</DataGrid>);
};
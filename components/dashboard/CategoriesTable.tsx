import Image from "next/image";
import { ActionButton } from "@/components/dashboard/ActionButton";
import { CategoryDialog } from "@/components/dashboard/CategoryDialog";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Category } from "@/lib/types";

export function CategoriesTable({ categories }: { categories: Category[] }) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Category</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="pr-4 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories.map((category) => (
            <TableRow key={category._id}>
              <TableCell className="pl-4">
                <div className="flex w-48 items-center gap-3">
                  <Image
                    src={category.image}
                    alt=""
                    width={48}
                    height={48}
                    className="size-12 shrink-0 rounded-lg object-cover"
                  />
                  <span className="truncate font-medium">{category.name}</span>
                </div>
              </TableCell>
              <TableCell className="whitespace-normal">
                <p className="w-64 text-sm wrap-anywhere text-muted-foreground">{category.description}</p>
              </TableCell>
              <TableCell>
                {category.isActive ? (
                  <StatusBadge status="approved" label="Active" />
                ) : (
                  <StatusBadge status="sold" label="Off" />
                )}
              </TableCell>
              <TableCell className="pr-4">
                <div className="flex justify-end gap-2">
                  <CategoryDialog category={category} />
                  <ActionButton
                    label={category.isActive ? "Turn off" : "Turn on"}
                    path={`/categories/${category._id}`}
                    method="PATCH"
                    body={{ isActive: !category.isActive }}
                    successText={category.isActive ? "Category turned off" : "Category turned on"}
                  />
                  <ActionButton
                    label="Delete"
                    path={`/categories/${category._id}`}
                    method="DELETE"
                    successText="Category deleted"
                    confirm={{
                      title: "Delete this category?",
                      text: `"${category.name}" will be deleted. A category with listings cannot be deleted.`,
                    }}
                  />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

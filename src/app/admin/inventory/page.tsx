import Link from "next/link";
import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/admin-chrome";
import { InventoryTable } from "./table";
import { vehicles } from "@/lib/data";

export const metadata: Metadata = { title: "Inventory" };

export default function InventoryPage() {
  return (
    <>
      <PageHeader title="Inventory" sub="Intake → inspection → reconditioning → listed → reserved → sold">
        <button className="btn-secondary">Import CSV</button>
        <Link href="/admin/inventory/new" className="btn-primary"><Plus className="size-4" aria-hidden /> Add vehicle</Link>
      </PageHeader>
      <InventoryTable rows={vehicles} />
    </>
  );
}

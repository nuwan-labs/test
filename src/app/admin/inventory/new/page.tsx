import type { Metadata } from "next";
import { PageHeader } from "@/components/admin-chrome";
import { IntakeForm } from "./intake-form";
import { vehicleTypes } from "@/lib/vehicle-types";

export const metadata: Metadata = { title: "Add vehicle" };

export default function NewVehiclePage() {
  return (
    <>
      <PageHeader title="Add vehicle" sub="Fields are generated from the vehicle type definition — no code change to add new types." />
      <IntakeForm types={vehicleTypes} />
    </>
  );
}

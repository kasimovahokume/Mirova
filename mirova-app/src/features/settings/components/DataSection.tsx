"use client";

import { useState } from "react";
import { Download, Trash } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/shared/components/ui/button";
import { Dialog, DialogTrigger } from "@/shared/components/ui/dialog";
import { SectionCard } from "@/shared/components/common/SectionCard";
import { DeleteAccountDialog } from "@/features/settings/components/DeleteAccountDialog";
import { buildApplicationsCsv, CSV_FILENAME } from "@/features/settings/csv-export";
import type { CsvApplication } from "@/features/settings/types";

interface DataSectionProps {
  applications: CsvApplication[];
}

/** CSV export of all mock applications + a demo-only danger zone with a typed confirmation dialog. */
export function DataSection({ applications }: DataSectionProps) {
  const [deleteOpen, setDeleteOpen] = useState(false);

  function handleExport() {
    const csv = buildApplicationsCsv(applications);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = CSV_FILENAME;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success("CSV faylı yükləndi");
  }

  function handleDeleteConfirm() {
    setDeleteOpen(false);
    toast("Demo rejimdə hesab silinmir");
  }

  return (
    <div className="space-y-6">
      <SectionCard title="Məlumatlar" description="Müraciətləri CSV faylı kimi yüklə">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Bütün müraciətlər cədvəl formatında ixrac olunur.
          </p>
          <Button type="button" variant="outline" onClick={handleExport} className="shrink-0">
            <Download className="size-4" aria-hidden="true" />
            CSV ixrac et
          </Button>
        </div>
      </SectionCard>

      <section
        aria-labelledby="danger-zone-title"
        className="rounded-2xl bg-card p-5 ring-1 ring-destructive/30"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2
              id="danger-zone-title"
              className="text-base font-semibold tracking-tight text-destructive"
            >
              Təhlükəli zona
            </h2>
            <p className="text-sm text-muted-foreground">
              Hesabın silinməsi bütün məlumatları silir. Bu əməliyyat geri qaytarıla bilməz.
            </p>
          </div>

          <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
            <DialogTrigger asChild>
              <Button type="button" variant="destructive" className="shrink-0">
                <Trash className="size-4" aria-hidden="true" />
                Hesabı sil
              </Button>
            </DialogTrigger>
            {deleteOpen ? <DeleteAccountDialog onConfirm={handleDeleteConfirm} /> : null}
          </Dialog>
        </div>
      </section>
    </div>
  );
}

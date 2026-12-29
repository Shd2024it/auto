"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Files, FileText, FolderOpen, HardDrive, Monitor } from "lucide-react";

interface PCDetailsDialogProps {
  pc: any | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PCDetailsDialog({
  pc,
  open,
  onOpenChange,
}: PCDetailsDialogProps) {
  if (!pc) return null;

  const formatSize = (bytes: number) => {
    if (!bytes) return "0 Bytes";

    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));

    return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
  };

  const groupedFiles = pc.advFiles.reduce(
    (groups: Record<string, any[]>, file: any) => {
      const groupName = file.fileName.split("-")[0];

      if (!groups[groupName]) {
        groups[groupName] = [];
      }

      groups[groupName].push(file);

      return groups;
    },
    {},
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border shadow-2xl p-0 gap-0">
        {/* Header */}
        <DialogHeader className="border-b bg-muted/30 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
              <Monitor className="h-6 w-6 text-primary" />
            </div>

            <div className="flex-1">
              <DialogTitle className="text-xl font-bold">
                {pc.name} - Files
              </DialogTitle>
              <p className="mt-1 text-xs text-muted-foreground">
                Advertisement file management
              </p>
            </div>

            <span
              className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                pc.status === "Online"
                  ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                  : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  pc.status === "Online" ? "bg-green-500" : "bg-red-500"
                }`}
              />
              {pc.status}
            </span>
          </div>
        </DialogHeader>

        <div className="space-y-5 p-6">
          {/* Summary */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border bg-muted/20 p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-md">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Files className="h-4 w-4" />
                <span className="text-xs font-medium">Total Files</span>
              </div>

              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                {pc.advCount}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Advertisement files
              </p>
            </div>

            <div className="rounded-xl border bg-muted/20 p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-md">
              <div className="flex items-center gap-2 text-muted-foreground">
                <HardDrive className="h-4 w-4" />
                <span className="text-xs font-medium">Total Size</span>
              </div>

              <h2 className="mt-2 text-xl font-bold tracking-tight">
                {formatSize(
                  pc.advFiles?.reduce(
                    (sum: number, file: any) => sum + file.fileSize,
                    0,
                  ) || 0,
                )}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Combined file size
              </p>
            </div>
          </div>

          {/* File List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                {/* <h3 className="text-sm font-bold">Advertisement Files</h3> */}
                <h3 className="text-sm text-muted-foreground">
                  All available .ADV files on this computer
                </h3>
              </div>

              <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                {pc.advFiles?.length || 0} Files
              </span>
            </div>

            {pc.advFiles?.length > 0 ? (
              <div className="max-h-[400px] overflow-y-auto overflow-x-hidden rounded-xl border scrollbar-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                      <TableHead className="w-[75px]">No.</TableHead>
                      <TableHead>File Name</TableHead>
                      <TableHead className="text-right">Size</TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {pc.advFiles.map((file: any, index: number) => (
                      <TableRow
                        key={`${file.fileName}-${index}`}
                        className="group transition-colors hover:bg-primary/5"
                        style={{
                          animation: "textReveal 0.5s ease-out both",
                          animationDelay: `${index * 60}ms`,
                        }}
                      >
                        <TableCell>
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                            {index + 1}
                          </span>
                        </TableCell>

                        <TableCell>
                          <div className="flex min-w-0 items-center gap-2">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10">
                              <FileText className="h-4 w-4 text-blue-500" />
                            </div>

                            <span className="break-all text-sm font-medium">
                              {file.fileName}
                            </span>
                          </div>
                        </TableCell>

                        <TableCell className="text-right">
                          <span className="whitespace-nowrap rounded-md bg-muted px-2 py-1 text-xs font-medium text-blue-500">
                            {formatSize(file.fileSize)}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-12 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <FolderOpen className="h-6 w-6 text-muted-foreground" />
                </div>

                <p className="font-semibold">No ADV Files Found</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  No advertisement files available on this PC.
                </p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

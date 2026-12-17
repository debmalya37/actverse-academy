"use client";

import { useTransition } from "react";
import { toggleBannerStatus, deleteBanner } from "@/actions/banners";
import { Button } from "@/components/ui/button";

export function BannerRowActions({
  id,
  isActive,
}: {
  id: string;
  isActive: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            await toggleBannerStatus(id, !isActive);
          })
        }
      >
        {isActive ? "Turn Off" : "Turn On"}
      </Button>
      <Button
        type="button"
        variant="destructive"
        size="sm"
        disabled={isPending}
        onClick={() =>
          startTransition(async () => {
            await deleteBanner(id);
          })
        }
      >
        Delete
      </Button>
    </div>
  );
}
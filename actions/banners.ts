"use server";

import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

async function checkAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }
}

export async function getBanners() {
  await checkAdmin();
  return await prisma.flashBanner.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });
}

export async function getActiveFlashBanners() {
  return await prisma.flashBanner.findMany({
    where: { isActive: true },
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });
}

export async function createBanner(formData: FormData) {
  await checkAdmin();

  const title = (formData.get("title") as string)?.trim();
  const message = (formData.get("message") as string)?.trim();
  const badge = ((formData.get("badge") as string) || "").trim() || null;
  const ctaLabel = ((formData.get("ctaLabel") as string) || "").trim() || null;
  const ctaHref = ((formData.get("ctaHref") as string) || "").trim() || null;
  const orderStr = formData.get("order") as string;
  const order = orderStr ? parseInt(orderStr, 10) || 0 : 0;
  const isActive = formData.get("isActive") === "on";

  if (!title || !message) {
    throw new Error("Title and message are required.");
  }

  await prisma.flashBanner.create({
    data: {
      title,
      message,
      badge,
      ctaLabel,
      ctaHref,
      order,
      isActive,
    },
  });

  revalidatePath("/admin/banners");
  revalidatePath("/");
}

export async function toggleBannerStatus(id: string, isActive: boolean) {
  await checkAdmin();

  await prisma.flashBanner.update({
    where: { id },
    data: { isActive },
  });

  revalidatePath("/admin/banners");
  revalidatePath("/");
}

export async function deleteBanner(id: string) {
  await checkAdmin();

  await prisma.flashBanner.delete({
    where: { id },
  });

  revalidatePath("/admin/banners");
  revalidatePath("/");
}
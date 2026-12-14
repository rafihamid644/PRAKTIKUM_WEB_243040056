"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

function readText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function readId(formData: FormData) {
  const id = Number(formData.get("id"));
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export async function createNote(formData: FormData) {
  const title = readText(formData, "title");
  const content = readText(formData, "content");
  const category = readText(formData, "category") || "Umum";
  if (!title || !content) {
    throw new Error("Judul dan isi catatan wajib diisi.");
  }

  await prisma.note.create({ data: { title, content, category } });
  revalidatePath("/");
}

export async function updateNote(formData: FormData) {
  const id = readId(formData);
  const title = readText(formData, "title");
  const content = readText(formData, "content");
  const category = readText(formData, "category") || "Umum";
  if (!id || !title || !content) {
    throw new Error("ID, judul, dan isi catatan wajib diisi dengan benar.");
  }

  await prisma.note.update({
    where: { id },
    data: { title, content, category },
  });
  revalidatePath("/");
}

export async function deleteNote(formData: FormData) {
  const id = readId(formData);
  if (!id) {
    throw new Error("ID catatan tidak valid.");
  }

  await prisma.note.delete({ where: { id } });
  revalidatePath("/");
}

export async function createInventoryItem(formData: FormData) {
  const name = readText(formData, "name");
  const category = readText(formData, "category");
  const quantityValue = Number(formData.get("quantity"));
  if (
    !name ||
    !category ||
    !Number.isSafeInteger(quantityValue) ||
    quantityValue < 0
  ) {
    throw new Error("Nama, kategori, dan jumlah barang wajib diisi dengan benar.");
  }

  await prisma.inventoryItem.create({
    data: {
      name,
      category,
      quantity: quantityValue,
      isAvailable: formData.get("isAvailable") === "on",
    },
  });
  revalidatePath("/inventaris");
}

export async function updateInventoryItem(formData: FormData) {
  const id = readId(formData);
  const name = readText(formData, "name");
  const category = readText(formData, "category");
  const quantityValue = Number(formData.get("quantity"));
  if (
    !id ||
    !name ||
    !category ||
    !Number.isSafeInteger(quantityValue) ||
    quantityValue < 0
  ) {
    throw new Error("ID, nama, kategori, dan jumlah barang harus valid.");
  }

  await prisma.inventoryItem.update({
    where: { id },
    data: {
      name,
      category,
      quantity: quantityValue,
      isAvailable: formData.get("isAvailable") === "on",
    },
  });
  revalidatePath("/inventaris");
}

export async function deleteInventoryItem(formData: FormData) {
  const id = readId(formData);
  if (!id) {
    throw new Error("ID barang tidak valid.");
  }

  await prisma.inventoryItem.delete({ where: { id } });
  revalidatePath("/inventaris");
}

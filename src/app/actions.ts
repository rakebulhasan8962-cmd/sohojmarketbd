"use server";

import { db } from "@/db";
import { orders, settings } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function submitOrder(data: {
  name: string;
  address: string;
  phone: string;
  shippingArea: string;
  quantity: number; // নতুন: quantity যোগ করা হয়েছে
  subtotal: number;
  shippingFee: number;
  total: number;
}) {
  const [insertedOrder] = await db
    .insert(orders)
    .values({
      name: data.name,
      address: data.address,
      phone: data.phone,
      shippingArea: data.shippingArea,
      quantity: data.quantity, // ডাটাবেজে quantity সেভ হবে
      subtotal: data.subtotal,
      shippingFee: data.shippingFee,
      total: data.total,
      status: "pending",
    })
    .returning();

  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true, order: insertedOrder };
}

export async function getAllOrders() {
  try {
    return await db.select().from(orders).orderBy(desc(orders.createdAt));
  } catch (error) {
    console.error("Failed to fetch orders:", error);
    return [];
  }
}

export async function confirmOrderStatus(orderId: number) {
  await db
    .update(orders)
    .set({ status: "confirmed" })
    .where(eq(orders.id, orderId));

  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true };
}

// স্ট্যাটাস পরিবর্তন করার জন্য (Pending, Confirmed, Shipped, Delivered, Cancelled ইত্যাদি যেকোনোটি সেট করতে)
export async function updateOrderStatus(orderId: number, status: string) {
  try {
    await db.update(orders).set({ status }).where(eq(orders.id, orderId));
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
}

// অর্ডার ডিলিট করার জন্য
export async function deleteOrder(orderId: number) {
  try {
    await db.delete(orders).where(eq(orders.id, orderId));
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
}

export async function getOrdersByPhone(phone: string) {
  try {
    return await db
      .select()
      .from(orders)
      .where(eq(orders.phone, phone.trim()))
      .orderBy(desc(orders.createdAt));
  } catch (error) {
    return [];
  }
}

// হোয়াটসঅ্যাপ নাম্বার ম্যানেজ করার ফাংশন
export async function getWhatsappNumber() {
  try {
    const [res] = await db.select().from(settings).limit(1);
    if (!res) {
      return "8801639193531";
    }
    return (res as any).whatsappNumber || "8801639193531";
  } catch (error) {
    console.warn("Settings table query failed, returning default whatsapp number.");
    return "8801639193531";
  }
}

export async function updateWhatsappNumber(number: string) {
  try {
    const [res] = await db.select().from(settings).limit(1);
    if (res) {
      await db.update(settings).set({ whatsappNumber: number } as any).where(eq(settings.id, res.id));
    } else {
      await db.insert(settings).values({ whatsappNumber: number } as any);
    }
    revalidatePath("/");
    revalidatePath("/admin");
    return { success: true };
  } catch (error) {
    console.error("Failed to update whatsapp number:", error);
    return { success: false, error };
  }
}

import crypto from "crypto";

export async function uploadImageToCloudinary(formData: FormData) {
  try {
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return { success: false, error: "কোনো ছবি ফাইল পাওয়া যায়নি।" };
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      return {
        success: false,
        error: "Cloudinary এনভায়রনমেন্ট ভেরিয়েবল (.env) কনফিগার করা নেই।",
      };
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Data = `data:${file.type || "image/jpeg"};base64,${buffer.toString("base64")}`;

    const timestamp = Math.floor(Date.now() / 1000);
    const folder = "sohojmarket";
    const signatureBase = `folder=${folder}×tamp=${timestamp}${apiSecret}`;
    const signature = crypto
      .createHash("sha1")
      .update(signatureBase)
      .digest("hex");

    const uploadPayload = new FormData();
    uploadPayload.append("file", base64Data);
    uploadPayload.append("api_key", apiKey);
    uploadPayload.append("timestamp", String(timestamp));
    uploadPayload.append("signature", signature);
    uploadPayload.append("folder", folder);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: uploadPayload,
      }
    );

    const data = await response.json();

    if (!response.ok || !data.secure_url) {
      return {
        success: false,
        error: data?.error?.message || "Cloudinary-তে ছবি আপলোড ব্যর্থ হয়েছে।",
      };
    }

    return {
      success: true,
      url: data.secure_url as string,
    };
  } catch (error: any) {
    console.error("Cloudinary upload error:", error);
    return {
      success: false,
      error: error?.message || "ছবি আপলোড করার সময় সার্ভার ত্রুটি হয়েছে।",
    };
  }
}
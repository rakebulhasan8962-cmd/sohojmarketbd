import { db } from "@/db";
import { siteContent } from "@/db/schema";
import { eq } from "drizzle-orm";

export type SiteContent = {
  adminWhatsApp: string;
  hero: {
    badge: string;
    title: string;
    description: string;
    tags: string[];
    imageUrl: string;
  };
  features: Array<{ title: string; subtitle: string; icon: string }>;
  details: {
    title: string;
    text1: string;
    text2: string;
    pointsTitle: string;
    points: Array<{ title: string; description: string }>;
    imageUrl: string;
  };
  whyUs: {
    title: string;
    points: Array<{ title: string; description: string }>;
    imageUrl: string;
  };
  targetAudience: {
    title: string;
    points: string[];
    imageUrl: string;
  };
  packages: Array<{ name: string; description: string; id: string }>;
  faqs: Array<{ question: string; answer: string }>;
  pricing: {
    productName: string;
    productPrice: number;
    shippingInside: number;
    shippingOutside: number;
  };
};

export const defaultContent: SiteContent = {
  adminWhatsApp: "8801639193531",
  hero: {
    badge: "Hanging Hand Soap",
    title: "আপনার বাথরুমেও যোগ করবে সৌন্দর্য",
    description: "সাধারণ সাবানের বাইরে একটু নতুনত্ব নিয়ে আসুন! আঙুরের থোকার আদলে হাতে তৈরি আকর্ষণীয় Hanging Soap। মনোরম Grape Fragrance এবং ঝুলিয়ে রাখার সুবিধাসহ প্রতিদিনের পরিচ্ছন্নতার অভ্যাসে যোগ করুন একটু ভিন্নতা।",
    tags: ["✓ ১০০% হ্যান্ডমেড", "✓ প্রাকৃতিক সুগন্ধি", "✓ স্কিন-ফ্রেন্ডলি"],
    imageUrl: "/images/hero.png"
  },
  features: [
    { title: "সারা বাংলাদেশে", subtitle: "হোম ডেলিভারি সুবিধা", icon: "Truck" },
    { title: "Cash on Delivery", subtitle: "পণ্য হাতে পেয়ে মূল্য পরিশোধ", icon: "Banknote" },
    { title: "নিরাপদ পণ্য", subtitle: "যত্নসহকারে প্যাকেজিং", icon: "ShieldCheck" },
    { title: "Premium Quality", subtitle: "বিশেষ মানুষের জন্য বিশেষ পছন্দ", icon: "Award" },
  ],
  details: {
    title: "",
    text1: "সাধারণ সাবানের বাইরে একটু নতুনত্ব নিয়ে আসুন! আঙুরের থোকার আদলে হাতে তৈরি আকর্ষণীয় Hanging Soap। মনোরম Grape Fragrance এবং ঝুলিয়ে রাখার সুবিধাসহ প্রতিদিনের পরিচ্ছন্নতার অভ্যাসে যোগ করুন একটু ভিন্নতা।।",
    text2: "সাধারণ সাবান নয়, একটু ভিন্ন অভিজ্ঞতা!প্রতিদিনের ব্যবহার্য একটি পণ্যও হতে পারে সুন্দর ও আকর্ষণীয়।আমাদের Grape Cluster Hanging Soap তৈরি করা হয়েছে আঙুরের থোকার অনুপ্রেরণায়। এর সুন্দর আকৃতি, মনোরম সুগন্ধ এবং ঝুলিয়ে রাখার সুবিধা একে করে তুলেছে সাধারণ সাবানের চেয়ে আলাদা।",
    pointsTitle: "আপনি পাবেন",
    points: [
      { title: "আকর্ষণীয় Grape Design", description: "আঙুরের থোকার আদলে তৈরি ব্যতিক্রমী ডিজাইন, যা দেখতে সুন্দর ও নজরকাড়া।" },
      { title: "মনোরম Grape Fragrance", description: "আঙুরের সুগন্ধে প্রতিদিনের সাবান ব্যবহারে যোগ হবে একটি মনোরম অনুভূতি।" },
      { title: "Transparent Glycerin Soap Base", description: "স্বচ্ছ গ্লিসারিন সাবান বেস দিয়ে তৈরি।" }
    ],
    imageUrl: "/images/details.png"
  },
  whyUs: {
    title: "কীভাবে ব্যবহার করবেন?",
    points: [
      { title: "সাবান ভিজিয়ে নিন:", description: "পানি দিয়ে সাবানটি ভালোভাবে ভিজিয়ে নিন।" },
      { title: "ফেনা তৈরি করুন:", description: "হাতে আলতোভাবে ঘষে পর্যাপ্ত পরিমাণে ফেনা তৈরি করুন।" },
      { title: "প্রয়োজন অনুযায়ী ব্যবহার:", description: "হাত বা ত্বক পরিষ্কার করতে প্রয়োজন অনুযায়ী ব্যবহার করুন।" },
      { title: "পরিষ্কার করে ধুয়ে নিন:", description: "ব্যবহারের পর পরিষ্কার পানি দিয়ে ভালোভাবে ধুয়ে নিন।" },
      { title: "ঝুলিয়ে রাখুন:", description: "ব্যবহার শেষে সাবানটি ঝুলিয়ে রাখুন যেন পানি ঝরে গিয়ে শুকনো থাকে।" }
    ],
    imageUrl: "/images/why-us.png"
  },
  targetAudience: {
    title: "কার জন্য এই Hanging Hand Soap?",
    points: [
      "যারা পরিবারের জন্য নিরাপদ ও মানসম্মত হ্যান্ড সোপ চান।",
      "যারা বাথরুম বা বেসিন পরিষ্কার ও গোছানো রাখতে পছন্দ করেন।",
      "যারা ঘরের জন্য আকর্ষণীয় ও ব্যবহারবান্ধব প্রোডাক্ট বেছে নেন।",
      "যারা সাবানদানি বা পানিতে জমে থাকা সাবানের ঝামেলা এড়াতে চান।",
      "যারা দৈনন্দিন ব্যবহারে কোমল ও সুগন্ধি হ্যান্ড সোপ খোঁজেন।"
    ],
    imageUrl: "/images/target.png"
  },
  packages: [
    { id: "family", name: "Single Pack (২৫ পিস)", description: "নিজের ব্যবহার বা প্রথমবার ট্রাই করার জন্য আদর্শ ।" },
    { id: "large", name: "Combo / Gift Pack (50 পিস)", description: "পুরো পরিবার বা বাসার একাধিক ওয়াশরুম ও বেসিনের জন্য সাশ্রয়ী প্যাক।" }
  ],
  faqs: [
    { question: "পণ্যটি কীভাবে অর্ডার করব?", answer: "\"অর্ডার করতে চাই\" বাটনে ক্লিক করুন। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি সুবিধা রয়েছে।" },
    { question: "ঢাকার বাইরে ডেলিভারি হবে?", answer: "হ্যাঁ, আমরা সারা বাংলাদেশে কুরিয়ারের মাধ্যমে হোম ডেলিভারি দিয়ে থাকি।" },
    { question: "পণ্যটি কি নিরাপদ ও মানসম্মত?", answer: "অবশ্যই। আমাদের সম্পূর্ণ স্বাস্থ্যসম্মত উপায়ে তৈরি।" },
    { question: "অর্ডার করার আগে কোনো প্রশ্ন থাকলে?", answer: "আমাদের দেওয়া হোয়াটসঅ্যাপ নাম্বারে বা পেজে মেসেজ করতে পারেন।" }
  ],
  pricing: {
    productName: "Grape Cluster Hanging Soap",
    productPrice: 490,
    shippingInside: 80,
    shippingOutside: 120
  }
};

export async function getSiteContent(): Promise<SiteContent> {  
  try {
    const result = await db.select().from(siteContent).limit(1);
    if (result.length > 0 && result[0].content) {
      const data = result[0].content as any;
      // ডাটাবেজে যদি adminWhatsApp না থাকে, তবে ডিফল্ট নাম্বারটি যুক্ত করে রিটার্ন করবে
      return {
        ...defaultContent,
        ...data,
        adminWhatsApp: data.adminWhatsApp || defaultContent.adminWhatsApp
      };
    }
  } catch (error) {
    console.log("Database fetch failed, falling back to default content:", error);
  }
  return defaultContent;
}

export async function updateSiteContent(content: SiteContent) {
  try {
    const existing = await db.select().from(siteContent).limit(1);
    if (existing.length > 0) {
      await db.update(siteContent)
        .set({ 
          content: content as any, 
          updatedAt: new Date() 
        })
        .where(eq(siteContent.id, existing[0].id));
    } else {
      await db.insert(siteContent).values({ 
        content: content as any 
      });
    }
    return { success: true };
  } catch (error) {
    console.error("Database update failed:", error);
    throw error;
  }
}
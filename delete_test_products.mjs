import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { products } from "./drizzle/schema.ts";
import { eq } from "drizzle-orm";

const pool = mysql.createPool(process.env.DATABASE_URL);
const db = drizzle(pool);

async function deleteTestProducts() {
  try {
    // حذف جميع المنتجات
    const result = await db.delete(products).execute();
    console.log("✓ تم حذف جميع المنتجات الاختبارية بنجاح");
    process.exit(0);
  } catch (error) {
    console.error("✗ خطأ في حذف المنتجات:", error);
    process.exit(1);
  }
}

deleteTestProducts();

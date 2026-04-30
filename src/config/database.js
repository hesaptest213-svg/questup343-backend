import dotenv from "dotenv";

dotenv.config();

export const isDatabaseEnabled = Boolean(process.env.DATABASE_URL);

export async function connectDB() {
  if (!process.env.DATABASE_URL) {
    console.log("DATABASE YOK → demo mode");
    return null;
  }

  try {
    console.log("Database bağlandı (demo)");
    return null;
  } catch (error) {
    console.error("Database hata:", error.message);
    return null;
  }
}

export async function query() {
  throw new Error("Database aktif değil");
}

export async function queryOne() {
  return null;
}

export async function queryAll() {
  return [];
}

export default {
  connectDB,
  query,
  queryOne,
  queryAll
};

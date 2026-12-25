import "server-only";
import { connection } from "next/server";
import { ensureSeed } from "./seed";

export async function bootDesk() {
  await connection();
  await ensureSeed();
}

import { NextResponse } from "next/server";
import { connection } from "next/server";
import { getSupabase } from "@/lib/supabase";

export async function GET() {
  await connection();
  const { data, error } = await getSupabase()
    .from("runs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

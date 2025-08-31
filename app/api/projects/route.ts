// app/api/projects/route.ts
import { NextResponse } from "next/server";
import projects from "../../../data/projects.json";

export async function GET() {
  return NextResponse.json(projects);
}

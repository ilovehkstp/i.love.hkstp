import { digestResponse } from "@/app/api/community/digest";

export function GET() {
  return digestResponse("en");
}

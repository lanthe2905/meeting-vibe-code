/**
 * Example API Route - Meeting by ID
 * Demonstrates using constants with dynamic routes
 */

import { 
  HTTP_STATUS, 
  ERROR_CODES, 
  ERROR_MESSAGES,
  API_ENDPOINTS 
} from "@repo/constants";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  // Example: Using constants for error handling
  if (!id) {
    return NextResponse.json(
      {
        error: ERROR_MESSAGES[ERROR_CODES.INVALID_INPUT],
        code: ERROR_CODES.INVALID_INPUT,
      },
      { status: HTTP_STATUS.BAD_REQUEST }
    );
  }

  // Simulate meeting not found
  if (id === "999") {
    return NextResponse.json(
      {
        error: ERROR_MESSAGES[ERROR_CODES.MEETING_NOT_FOUND],
        code: ERROR_CODES.MEETING_NOT_FOUND,
      },
      { status: HTTP_STATUS.NOT_FOUND }
    );
  }

  // Success response
  return NextResponse.json(
    {
      id,
      title: "Example Meeting",
      status: "active",
      endpoint: API_ENDPOINTS.MEETING_BY_ID(id),
    },
    { status: HTTP_STATUS.OK }
  );
}




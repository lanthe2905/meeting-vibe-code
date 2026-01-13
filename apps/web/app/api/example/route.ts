/**
 * Example API Route - Backend Usage of Constants
 * 
 * This demonstrates how to use shared constants in Backend (API routes)
 */

import { 
  HTTP_STATUS, 
  ERROR_CODES, 
  ERROR_MESSAGES,
  API_ENDPOINTS 
} from "@repo/constants";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Example: Using HTTP_STATUS constants
    const successResponse = {
      message: "API route using shared constants",
      status: HTTP_STATUS.OK,
      endpoints: {
        users: API_ENDPOINTS.USERS,
        meetings: API_ENDPOINTS.MEETINGS,
      },
      constants: {
        httpStatus: {
          ok: HTTP_STATUS.OK,
          notFound: HTTP_STATUS.NOT_FOUND,
          internalError: HTTP_STATUS.INTERNAL_SERVER_ERROR,
        },
        errorCodes: {
          notFound: ERROR_CODES.NOT_FOUND,
          authRequired: ERROR_CODES.AUTH_REQUIRED,
        },
      },
    };

    return NextResponse.json(successResponse, { 
      status: HTTP_STATUS.OK 
    });
  } catch (error) {
    // Example: Using ERROR_CODES and ERROR_MESSAGES
    return NextResponse.json(
      { 
        error: ERROR_MESSAGES[ERROR_CODES.INTERNAL_ERROR],
        code: ERROR_CODES.INTERNAL_ERROR 
      },
      { status: HTTP_STATUS.INTERNAL_SERVER_ERROR }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Example: Validation using constants
    if (!body.name) {
      return NextResponse.json(
        {
          error: ERROR_MESSAGES[ERROR_CODES.MISSING_REQUIRED_FIELD],
          code: ERROR_CODES.MISSING_REQUIRED_FIELD,
          field: "name",
        },
        { status: HTTP_STATUS.BAD_REQUEST }
      );
    }

    // Example: Success response
    return NextResponse.json(
      {
        message: "Data received successfully",
        data: body,
      },
      { status: HTTP_STATUS.CREATED }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: ERROR_MESSAGES[ERROR_CODES.VALIDATION_ERROR],
        code: ERROR_CODES.VALIDATION_ERROR,
      },
      { status: HTTP_STATUS.BAD_REQUEST }
    );
  }
}




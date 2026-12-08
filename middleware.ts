
import { NextRequest, NextResponse } from "next/server";

const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";

const API_URL = process.env.NEXT_PUBLIC_DOOZY_API_BASE_URL;

export async function middleware(request: NextRequest) {
  const accessToken = request.cookies.get(ACCESS_TOKEN_KEY)?.value;
  const refreshToken = request.cookies.get(REFRESH_TOKEN_KEY)?.value;

  if (!accessToken || !refreshToken) {
    return redirectToLogin(request);
  }

  try {
    const profileResponse = await fetch(
      `${API_URL}/auth/me`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      }
    );

    if (profileResponse.ok) {
      return NextResponse.next();
    }

    if (profileResponse.status !== 401) {
      return redirectToLogin(request);
    }

    const refreshResponse = await fetch(
      `${API_URL}/auth/refresh`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          refreshToken,
        }),
        cache: "no-store",
      }
    );

    if (!refreshResponse.ok) {
      return redirectToLogin(request);
    }

    const refreshData = await refreshResponse.json();

    const newAccessToken = refreshData.access_token;
    const newRefreshToken = refreshData.refresh_token;

    if (!newAccessToken || !newRefreshToken) {
      return redirectToLogin(request);
    }

    const newProfileResponse = await fetch(
      `${API_URL}/auth/me`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${newAccessToken}`,
        },
        cache: "no-store",
      }
    );

    if (!newProfileResponse.ok) {
      return redirectToLogin(request);
    }

    const response = NextResponse.next();

    response.cookies.set({
      name: ACCESS_TOKEN_KEY,
      value: newAccessToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    response.cookies.set({
      name: REFRESH_TOKEN_KEY,
      value: newRefreshToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Authentication validation failed:", error);

    return redirectToLogin(request);
  }
}

function redirectToLogin(request: NextRequest) {
  const loginUrl = new URL("/auth/login", request.url);

  const response = NextResponse.redirect(loginUrl);

  response.cookies.set("redirect_after_login", request.nextUrl.pathname + request.nextUrl.search, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 300,
  });

  return response;
}

export const config = {
  matcher: ["/dashboard/:path*"],
};

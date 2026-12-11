import { NextRequest, NextResponse } from "next/server";

const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";

const API_URL = process.env.API_ORIGIN
  ? `${process.env.API_ORIGIN}/api/v1`
  : process.env.NEXT_PUBLIC_DOOZY_API_BASE_URL;

export async function middleware(request: NextRequest) {
  const accessToken = request.cookies.get(ACCESS_TOKEN_KEY)?.value;
  const refreshToken = request.cookies.get(REFRESH_TOKEN_KEY)?.value;

  if (!refreshToken) {
    return redirectToLogin(request);
  }

  try {
    if (accessToken) {
      const profileResponse = await fetch(`${API_URL}/auth/me`, {
        method: "GET",
        headers: {
          Cookie: `${ACCESS_TOKEN_KEY}=${accessToken}`,
        },
        cache: "no-store",
      });

      if (profileResponse.ok) {
        return NextResponse.next();
      }

      if (profileResponse.status !== 401) {
        return redirectToLogin(request);
      }
    }

    const refreshResponse = await fetch(`${API_URL}/auth/refresh`, {
      method: "POST",
      headers: {
        Cookie: `${REFRESH_TOKEN_KEY}=${refreshToken}`,
      },
      cache: "no-store",
    });

    if (!refreshResponse.ok) {
      return redirectToLogin(request);
    }

    const setCookies = refreshResponse.headers.getSetCookie();

    const newAccessCookie = setCookies.find((cookie) =>
      cookie.startsWith(`${ACCESS_TOKEN_KEY}=`)
    );

    if (!newAccessCookie) {
      return redirectToLogin(request);
    }

    const newAccessToken = newAccessCookie
      .split(";")[0]
      .substring(`${ACCESS_TOKEN_KEY}=`.length);

    const newProfileResponse = await fetch(`${API_URL}/auth/me`, {
      method: "GET",
      headers: {
        Cookie: `${ACCESS_TOKEN_KEY}=${newAccessToken}`,
      },
      cache: "no-store",
    });

    if (!newProfileResponse.ok) {
      return redirectToLogin(request);
    }

    const response = NextResponse.next();

    for (const cookie of setCookies) {
      response.headers.append("Set-Cookie", cookie);
    }

    return response;

  } catch (error) {
    console.error("Authentication validation failed:", error);

    return redirectToLogin(request);
  }
}

function redirectToLogin(request: NextRequest) {
  const loginUrl = new URL("/auth/login", request.url);

  const response = NextResponse.redirect(loginUrl);

  response.cookies.set(
    "redirect_after_login",
    request.nextUrl.pathname + request.nextUrl.search,
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 300,
    }
  );

  return response;
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
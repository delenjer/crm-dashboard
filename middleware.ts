import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

export default auth((request) => {
  const { pathname, search } = request.nextUrl
  const isLoggedIn = Boolean(request.auth?.user)

  const isProtectedRoute =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/projects')

  const isAuthRoute =
    pathname === '/login' ||
    pathname === '/register'

  if (isProtectedRoute && !isLoggedIn) {
    const loginUrl = new URL('/login', request.nextUrl)

    // Зберігаємо і pathname, і query-параметри.
    loginUrl.searchParams.set('callbackUrl', `${pathname}${search}`)

    return NextResponse.redirect(loginUrl)
  }

  if (isAuthRoute && isLoggedIn) {
    const callbackUrl =
      request.nextUrl.searchParams.get('callbackUrl') ?? '/'

    return NextResponse.redirect(
      new URL(getSafeCallbackUrl(callbackUrl), request.nextUrl),
    )
  }

  return NextResponse.next()
})

function getSafeCallbackUrl(value: string): string {
  // Дозволяємо тільки внутрішні URL.
  if (!value.startsWith('/') || value.startsWith('//')) {
    return '/'
  }

  return value
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)',
  ],
}
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // 1. Отримуємо сесійний кук
  const token = request.cookies.get('session-token')?.value
  const { pathname } = request.nextUrl

  // 2. Визначаємо захищені роути
  const isDashboardRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/projects')
  const isAuthRoute = pathname === '/login' || pathname === '/register'

  // 3. Якщо користувач НАМАГАЄТЬСЯ зайти на dashboard БЕЗ токена -> редірект на /login
  if (isDashboardRoute && !token) {
    const loginUrl = new URL('/login', request.url)
    // Зберігаємо початковий URL, щоб повернути користувача після логіну
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // 4. Якщо АВТОРИЗОВАНИЙ користувач іде на /login -> редірект на /
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // 5. Пропускаємо запит далі
  return NextResponse.next()
}

// 6. Config Matcher — вказує, для яких URL викликати Middleware
export const config = {
  matcher: [
    /*
     * Збігається з усіма шляхами, КРІМ:
     * - api routes (_next/static, _next/image, favicon.ico, public файли)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
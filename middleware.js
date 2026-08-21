import { NextResponse } from 'next/server';

export function middleware(request) {
  const url = request.nextUrl;
  const path = url.pathname;

  // 1. In pages/folders par middleware check nahi lagayega (taaki loop na bane)
  if (
    path.startsWith('/login') ||
    path.startsWith('/signup') ||
    path.startsWith('/api') ||
    path.startsWith('/_next') ||
    path.startsWith('/stonenox.ico') ||
    path.includes('.')
  ) {
    return NextResponse.next();
  }

  // 2. Token check karo (mdp_token jo humne auth me set kiya hai)
  const sessionToken = 
    request.cookies.get('mdp_token') || 
    request.cookies.get('next-auth.session-token') || 
    request.cookies.get('__Secure-next-auth.session-token');

  // 3. Agar token nahi hai, toh user ko www.stonenox.com/login par bhej do 
  // aur sath me current URL (jaise publish.stonenox.com) ko callbackUrl me bhej do
  if (!sessionToken) {
    const loginUrl = new URL('https://www.stonenox.com/login', request.url);
    
    // Poora current full URL as callbackUrl pass kar rahe hain
    loginUrl.searchParams.set('callbackUrl', request.url);
    
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
// import { NextResponse } from 'next/server';

// export function middleware(request) {
//   const url = request.nextUrl;
  
//   // Main stonenox.com domain ke session/token ki cookie check karte hain
//   const sessionToken = request.cookies.get('next-auth.session-token') || request.cookies.get('stonenox_token');

//   // Agar user login nahi hai, toh use main domain ke login page par bhej do
//   if (!sessionToken && !url.pathname.startsWith('/api')) {
//     return NextResponse.redirect(new URL('https://stonenox.com/login', request.url));
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
// };
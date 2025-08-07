// // middleware.ts
// import { NextResponse, type NextRequest } from 'next/server';
// import { auth } from '@/firebase/firebaseConfig';

// export async function middleware(request: NextRequest) {
//   const user = auth.currentUser;
//   const { pathname } = request.nextUrl;

//   // Redirect to login if not authenticated
//   if (!user && pathname !== '/login') {
//     return NextResponse.redirect(new URL('/login', request.url));
//   }

//   // Redirect to dashboard if logged in and trying to access login
//   if (user && pathname === '/login') {
//     return NextResponse.redirect(new URL('/dashboard', request.url));
//   }


//   return NextResponse.redirect(new URL('.', request.url));
// }

// // Optional: Configure matcher
// // export const config = {
// //   matcher: ['/((?!api|_next/static|favicon.ico).*)'],
// // };


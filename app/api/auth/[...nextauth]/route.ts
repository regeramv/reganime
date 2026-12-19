import NextAuth from 'next-auth';
import {NextResponse} from 'next/server';
import type {NextRequest} from 'next/server';
import {authOptions,isAuthConfigured} from '../../../../lib/auth';

const handler=NextAuth(authOptions);
type RouteContext={params:Promise<{nextauth:string[]}>};

async function handleAuth(request:NextRequest,context:RouteContext){
 if(!isAuthConfigured()){
  if(request.nextUrl.pathname==='/api/auth/session')return NextResponse.json(null);
  return NextResponse.json({error:'Authentication is not configured'},{status:503});
 }
 return handler(request,context);
}

export {handleAuth as GET, handleAuth as POST};

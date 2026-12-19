import type {NextAuthOptions} from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import {isAdminEmail} from './authz';

export function isAuthConfigured():boolean{
 return Boolean(process.env.GOOGLE_CLIENT_ID&&process.env.GOOGLE_CLIENT_SECRET&&process.env.NEXTAUTH_SECRET);
}

export const authOptions: NextAuthOptions = {
 providers: [
  GoogleProvider({
   clientId: process.env.GOOGLE_CLIENT_ID ?? '',
   clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
   authorization: {params: {prompt: 'select_account'}},
  }),
 ],
 secret: process.env.NEXTAUTH_SECRET,
 session: {strategy: 'jwt'},
 pages: {signIn: '/signin'},
 callbacks: {
  async jwt({token, profile}) {
   if(profile){
    const googleProfile=profile as {email?:string;email_verified?:boolean};
    // Only a verified Google email can participate in admin authorization.
    token.email=googleProfile.email_verified === true && googleProfile.email
     ? googleProfile.email
     : null;
   }
   token.isAdmin=Boolean(token.email && isAdminEmail(token.email));
   return token;
  },
  async session({session, token}) {
   if(session.user){
    session.user.email=token.email ?? null;
    session.user.isAdmin=Boolean(token.email && isAdminEmail(token.email));
   }
   return session;
  },
 },
};

'use client';

import {signIn,signOut,useSession} from 'next-auth/react';
import {usePathname} from 'next/navigation';

export function GoogleSignInButton({callbackUrl='/',className='primary',compact=false}:{callbackUrl?:string;className?:string;compact?:boolean}){
 return <button type="button" className={className} onClick={()=>{void signIn('google',{callbackUrl})}}>
  {compact?'Sign in':'Sign in with Google'}
 </button>;
}

export function SignOutButton({className='secondary',callbackUrl='/'}:{className?:string;callbackUrl?:string}){
 return <button type="button" className={className} onClick={()=>{void signOut({callbackUrl})}}>
  Sign out
 </button>;
}

export default function HeaderAuthButton(){
 const {data:session,status}=useSession();
 const pathname=usePathname();
 if(status==='loading')return <span className="authloading">Checking…</span>;
 if(session?.user)return <SignOutButton className="authbutton" callbackUrl={pathname}/>;
 return <GoogleSignInButton className="authbutton" callbackUrl={pathname} compact/>;
}

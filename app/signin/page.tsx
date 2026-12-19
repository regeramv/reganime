import {getServerSession} from 'next-auth';
import Link from 'next/link';
import {authOptions,isAuthConfigured} from '../../lib/auth';
import {GoogleSignInButton,SignOutButton} from '../../components/GoogleAuthButton';

export const dynamic='force-dynamic';

type SignInPageProps={searchParams:Promise<{callbackUrl?:string;error?:string}>};

function safeCallbackUrl(value:unknown):string{
 if(typeof value==='string'&&value.startsWith('/')&&!value.startsWith('//')&&!value.includes('\\'))return value;
 return '/';
}

export default async function SignInPage({searchParams}:SignInPageProps){
 const params=await searchParams;
 const callbackUrl=safeCallbackUrl(params.callbackUrl);
 const configMissing=!isAuthConfigured();
 const session=configMissing?null:await getServerSession(authOptions);
 const error=params.error==='admin'
  ? 'That Google account does not have admin access.'
  : params.error
   ? 'Sign-in could not be completed. Please try again.'
   : '';

 return <main className="container page authpage">
  <div className="authcard">
   <div className="eyebrow">KAIRO ACCOUNT</div>
   <h1>{session?.user?'You’re signed in':'Sign in'}<span className="pink">.</span></h1>
   {error&&<p className="authmessage error" role="alert">{error}</p>}
   {configMissing?
    <p className="authmessage error">Google sign-in is not configured yet. Add the required environment variables before using this page.</p>:
    session?.user?
     <>
      <p>Signed in as <strong>{session.user.email||session.user.name||'Google account'}</strong>.</p>
      <div className="authactions"><SignOutButton/><Link className="secondary" href="/">Back to KAIRO</Link></div>
     </>:
     <>
      <p>Use your Google account to sign in. Admin access is restricted to approved accounts.</p>
      <GoogleSignInButton callbackUrl={callbackUrl}/>
     </>}
   <Link className="playerlink authback" href="/">Back to KAIRO</Link>
  </div>
 </main>;
}

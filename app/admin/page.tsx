import {getServerSession} from 'next-auth';
import Link from 'next/link';
import {redirect} from 'next/navigation';
import {authOptions,isAuthConfigured} from '../../lib/auth';
import {isAdminEmail} from '../../lib/authz';
import {SignOutButton} from '../../components/GoogleAuthButton';

export const dynamic='force-dynamic';

export default async function AdminPage(){
 if(!isAuthConfigured())redirect('/signin?error=Configuration');
 const session=await getServerSession(authOptions);
 if(!session?.user)redirect('/signin?callbackUrl=%2Fadmin');
 const email=session.user.email?.toLowerCase();
 const authorized=Boolean(session.user.isAdmin&&email&&isAdminEmail(email));

 if(!authorized)redirect('/signin?error=admin');

 return <main className="container page adminpage">
  <div className="pageheading">
   <div className="eyebrow">KAIRO / ADMIN</div>
   <h1>Admin<span className="pink">.</span></h1>
   <p>This page is available only to approved Google accounts.</p>
  </div>
  <section className="adminpanel">
   <h2>Authorized session</h2>
   <p>Signed in as <strong>{email}</strong>.</p>
   <p>Provider: Google · Role: Administrator</p>
   <SignOutButton/>
  </section>
  <section className="adminpanel">
   <h2>Quick links</h2>
   <p>Return to the catalog or open a playback page.</p>
   <div className="authactions"><Link className="secondary" href="/">Home</Link><Link className="secondary" href="/watch/21">Watch</Link></div>
  </section>
 </main>;
}

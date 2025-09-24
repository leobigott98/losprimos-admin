import Link from 'next/link';
import NavLinks from '@/app/ui/dashboard/nav-links';
import Logo from '@/app/ui/logo';
import { PowerIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import { signOut } from '@/auth';

export default function SideNav() {
  return (
    <div className="flex h-full flex-col px-3 py-4 md:px-2">
      {/* <Link
        className="bg-[url('/logo1-horizontal.jpg')] h-28 mb-2 rounded-md md:bg-[url('/logo1.jpg')] bg-cover md:h-40"
        href="/dashboard"
      > */}
        {/* <Image 
        alt='logo arepazo'
        src='/logo1.jpg'
        width={500}
        height={500}
      /> */}
        {/* <div className="w-32 text-white md:w-40 h-40"> */}
          <Logo />
        {/* </div> */}
      {/* </Link> */}
      <div className="flex flex-row justify-between space-x-2 overflow-x-scroll md:overflow-hidden md:flex-col md:space-x-0 md:space-y-2">
        <NavLinks />
        <div className="hidden h-auto w-full grow rounded-md bg-gray-50 md:block"></div>
        <form
          action={async () => {
              'use server';
              await signOut({ redirectTo: '/' });
            }}
        >
          <button className="flex h-[48px] w-full grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3">
            <PowerIcon className="w-6" />
            <div className="hidden md:block">Cerrar Sesión</div>
          </button>
        </form>
      </div>
    </div>
  );
}

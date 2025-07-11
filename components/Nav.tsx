import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  number: string;
}


const NavLink = ({ href, children, number }: NavLinkProps) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <div className="flex flex-col items-end font-mono">
      <span className="font-thin font-serif text-xs -mb-1 mr-3.5">{number}</span>
      <Link
        href={href}
        className={`px-4 transition-colors duration-200 ${
          isActive ? "text-grey3" : "text-grey2 hover:text-grey3"
        }`}
      >
        {children}
      </Link>
    </div>
  );
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-grey3">
      <Nav />
      <main>{children}</main>
    </div>
  );
};

const Nav = () => {
  return (
    <header className="w-full py-6 flex justify-between md:items-center text-sm">
      <div className="md:flex items-center text-grey3 space-x-3 font-mono">
        <Link href="/">
          <div className="relative w-20 h-20">
            <Image
              src="/heron.svg"
              alt="Heron Logo"
              fill
              className="object-contain scale-x-[-1] -rotate-12"
            />
          </div>
        </Link>
      </div>

      <div className="flex items-center md:space-x-6">
        <div className="flex items-end space-x-2 bg-[#151417] rounded-full px-2 pb-2">
          <NavLink href="/" number="01">
            Home
          </NavLink>
          <NavLink href="/projects" number="02">
            Projects
          </NavLink>
          <NavLink href="/blogs" number="03">
            Blogs
          </NavLink>
        </div>
        <Link 
          href="mailto:oja227@nyu.edu"
          className="bg-[#414141] text-grey3 px-3.5 py-2 hover:bg-[#515151] rounded-md transition-colors duration-200 max-md:hidden"
        >
          Lets Talk
        </Link>
      </div>
    </header>
  );
};

export default Nav;
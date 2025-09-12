import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  number: string;
}
const normalize = (p: string) => (p === "/" ? "/" : p.replace(/\/+$/, ""));

const NavLink = ({ href, children, number }: NavLinkProps) => {
  const pathname = usePathname();
  const isActive = useMemo(() => {
    const p = normalize(pathname || "/");
    const h = normalize(href);
    if (h === "/") return p === "/"; // home should be exact
    return p === h || p.startsWith(h + "/"); // allow subroutes
  }, [pathname, href]);

  return (
    <div className="flex flex-col items-end font-mono border">
      <span className="font-thin font-serif text-xs -mb-0 pr-3.5 text-white">
        {number}
      </span>
      <Link
        href={href}
        className={`px-4 transition-colors duration-200 ${
          isActive
            ? "text-background bg-grey2 hover:bg-grey3"
            : "text-grey2 hover:text-white"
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
    <header className="w-full py-6 flex justify-between max-sm:justify-center md:items-center text-sm">
      <div className="md:flex items-center text-grey3 space-x-3 font-mono">
        <Link href="/">
          <div className="relative w-16 h-16 max-sm:hidden">
            <Image src="/logo.svg" alt="Logo" fill className="object-contain" />
          </div>
        </Link>
      </div>

      <div className="flex items-center md:space-x-6">
        <div className="flex items-end  bg-background rounded-full px-2 pb-2">
          <NavLink href="/" number="01">
            Home
          </NavLink>
          <NavLink href="/projects" number="02">
            Projects
          </NavLink>
          <NavLink href="/blogs" number="03">
            Blogs
          </NavLink>
          <NavLink href="/achievements" number="04">
            Achievements
          </NavLink>
        </div>
        {/*<Link
          href="mailto:oja227@nyu.edu"
          className=" text-grey3 px-3.5 py-2 hover:bg-[#515151]  transition-colors duration-200 max-md:hidden"
        >
          Lets Talk
        </Link>*/}
      </div>
    </header>
  );
};

export default Nav;

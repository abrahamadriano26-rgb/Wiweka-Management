
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const SideBar = () => {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    { name: "Service", href: "/admin/service" },
    { name: "Review", href: "/admin/review" },
    { name: "Message", href: "/admin/message" },
  ];

  const handleLogout = () => {
    router.push("/admin");
  };

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-[15rem] max-w-[1440px] flex-col overflow-hidden bg-ghostwhite">

      {/* LOGO */}
      <div className="mt-[1.938rem] flex h-[4.938rem] w-full items-center justify-center">
        <Image
          src="/Logo.avif"
          alt="Wiweka Management"
          width={120}
          height={73}
          priority
          className="h-auto w-[7.5rem] object-contain"
        />
      </div>

      {/* MENU */}
      <nav className="mt-[2.125rem] flex flex-col items-center px-[1.063rem]">
        <div className="flex w-[11.25rem] flex-col gap-[1.25rem]">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex h-[2.5rem] w-full items-center justify-center rounded-[10px] text-[1rem] transition-colors duration-200 ${
                  isActive
                    ? "bg-slateblue text-white"
                    : "bg-white text-black hover:bg-lavender"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* LOGOUT */}
      <div className="mt-auto w-full px-[2.437rem] pb-[1.312rem] pt-4">
        <button
          type="button"
          onClick={handleLogout}
          className="flex h-[1.875rem] w-full items-center justify-center rounded-lg bg-dodgerblue font-medium text-white transition-colors hover:bg-royalblue"
        >
          Logout
        </button>
      </div>

    </aside>
  );
};

export default SideBar;

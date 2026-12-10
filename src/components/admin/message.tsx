
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const MassageDashboard = () => {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    { name: "Service", href: "/service" },
    { name: "Review", href: "/review" },
    { name: "Message", href: "/massage" },
  ];

  const messages = [
    {
      id: 1,
      name: "I Made Aditya",
      email: "aditya@gmail.com",
      message:
        "Hello, I would like to know more about your services and pricing.",
    },
    {
      id: 2,
      name: "Ni Putu Sari",
      email: "sari.putu@gmail.com",
      message:
        "I am interested in your services. Can I schedule a consultation this week?",
    },
    {
      id: 3,
      name: "Komang Wijaya",
      email: "komang.w@gmail.com",
      message:
        "Could you please provide information about the registration process?",
    },
    {
      id: 4,
      name: "Kadek Pratama",
      email: "kadek.pratama@gmail.com",
      message:
        "Do you provide online consultations? I would like to know the available schedule.",
    },
    {
      id: 5,
      name: "Ayu Lestari",
      email: "ayu.lestari@gmail.com",
      message:
        "I would like to request more information about your latest services.",
    },
    {
      id: 6,
      name: "Dewa Mahendra",
      email: "dewa.m@gmail.com",
      message:
        "I have submitted an inquiry but have not received a response yet. Could you please check it?",
    },
    {
      id: 7,
      name: "Citra Dewi",
      email: "citra.dewi@gmail.com",
      message:
        "Is there any additional information about the requirements for new customers?",
    },
    {
      id: 8,
      name: "Putu Ramadhan",
      email: "putu.ramadhan@gmail.com",
      message:
        "I would like to discuss a potential collaboration with your company.",
    },
  ];

  const handleLogout = () => {
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-royalblue font-inter text-black">
      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="flex w-60 shrink-0 flex-col bg-ghostwhite">
          <div className="flex h-28 items-center justify-center px-6">
            <Image
              src="/images/logo.png"
              alt="Wiweka Management"
              width={120}
              height={73}
              className="h-auto w-[120px] object-contain"
              priority
            />
          </div>

          <nav className="flex-1 px-4 pt-5">
            <div className="flex flex-col gap-5">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex h-10 items-center justify-center rounded-[10px] transition-colors ${
                      isActive
                        ? "bg-slateblue text-white"
                        : "bg-white text-black hover:bg-slate-100"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* LOGOUT */}
          <div className="px-6 py-5">
            <button
              onClick={handleLogout}
              className="h-[30px] w-full rounded-lg bg-dodgerblue px-2 text-center font-medium text-white transition-colors hover:bg-blue-600"
            >
              Logout
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1 overflow-x-auto bg-royalblue p-6 md:p-10">
          <div className="mx-auto w-full max-w-[1123px] pt-10">

            {/* MESSAGE TABLE */}
            <div className="overflow-hidden rounded border border-silver bg-white shadow-sm">
              <table className="w-full min-w-[700px] table-fixed border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-left text-xs font-semibold">
                    <th className="w-[25%] border border-silver px-3 py-3">
                      Nama
                    </th>
                    <th className="w-[25%] border border-silver px-3 py-3">
                      Email
                    </th>
                    <th className="w-[50%] border border-silver px-3 py-3">
                      Message
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {messages.map((item) => (
                    <tr
                      key={item.id}
                      className="bg-gray-200 text-xs transition-colors hover:bg-gray-100"
                    >
                      <td className="border border-silver px-3 py-3 align-middle text-sm">
                        {item.name}
                      </td>

                      <td className="border border-silver px-3 py-3 align-middle text-[13px] break-all">
                        {item.email}
                      </td>

                      <td className="border border-silver px-3 py-3 align-middle leading-relaxed">
                        {item.message}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default MassageDashboard;

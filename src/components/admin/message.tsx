"use client";

type MessageItem = {
  id: number;
  name: string;
  email: string;
  message: string;
};

const initialMessages: MessageItem[] = [
  {
    id: 1,
    name: "I Made Aditya",
    email: "aditya@gmail.com",
    message: "Hello, I would like to know more about your services and pricing.",
  },
  {
    id: 2,
    name: "Ni Putu Sari",
    email: "sari.putu@gmail.com",
    message: "I am interested in your services. Can I schedule a consultation this week?",
  },
  {
    id: 3,
    name: "Komang Wijaya",
    email: "komang.w@gmail.com",
    message: "Could you please provide information about the registration process?",
  },
  {
    id: 4,
    name: "Kadek Pratama",
    email: "kadek.pratama@gmail.com",
    message: "Do you provide online consultations? I would like to know the available schedule.",
  },
  {
    id: 5,
    name: "Ayu Lestari",
    email: "ayu.lestari@gmail.com",
    message: "I would like to request more information about your latest services.",
  },
  {
    id: 6,
    name: "Dewa Mahendra",
    email: "dewa.m@gmail.com",
    message: "I have submitted an inquiry but have not received a response yet. Could you please check it?",
  },
  {
    id: 7,
    name: "Citra Dewi",
    email: "citra.dewi@gmail.com",
    message: "Is there any additional information about the requirements for new customers?",
  },
  {
    id: 8,
    name: "Putu Ramadhan",
    email: "putu.ramadhan@gmail.com",
    message: "I would like to discuss a potential collaboration with your company.",
  },
];

export default function MessageDashboard() {
  return (
    <div className="min-h-screen w-full bg-royalblue font-inter text-black">
      <main className="min-h-screen w-full overflow-x-auto p-6 md:p-10">
        <div className="mx-auto w-full max-w-[1123px] pt-10">
          {/* SPACER AGAR POSISI TABEL SEJAJAR VERTIKAL DENGAN REVIEW & SERVICE */}
          <div className="mb-4 flex justify-start">
            <div
              aria-hidden="true"
              className="invisible flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold"
            >
              Add <span className="text-lg leading-none">+</span>
            </div>
          </div>

          {/* MESSAGE TABLE */}
          <div className="overflow-x-auto rounded border border-silver bg-white shadow-sm">
            <table className="w-full min-w-[850px] table-fixed border-collapse text-left">
              <thead>
                <tr className="bg-[#f2f2f2] text-xs font-semibold text-black">
                  <th className="w-[25%] border border-silver px-4 py-3.5">
                    Customer Name
                  </th>
                  <th className="w-[25%] border border-silver px-4 py-3.5">
                    Email
                  </th>
                  <th className="w-[50%] border border-silver px-4 py-3.5">
                    Message
                  </th>
                </tr>
              </thead>

              <tbody>
                {initialMessages.map((item) => (
                  <tr
                    key={item.id}
                    className="bg-white transition-colors hover:bg-[#f8faff]"
                  >
                    <td className="break-words border border-silver px-4 py-5 align-middle text-sm font-bold leading-6 text-[#13264d]">
                      {item.name}
                    </td>
                    <td className="break-words border border-silver px-4 py-5 align-middle text-xs leading-6 text-[#333333]">
                      {item.email}
                    </td>
                    <td className="break-words border border-silver px-4 py-5 align-middle text-xs leading-6 text-[#333333]">
                      {item.message}
                    </td>
                  </tr>
                ))}

                {initialMessages.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-10 text-center text-gray-500"
                    >
                      No messages available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
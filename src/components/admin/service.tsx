
"use client";

import { useState } from "react";

type ServiceItem = {
  id: number;
  title: string;
  shortText: string;
  longText: string;
  action: "Publish" | "Draft";
  status: "Active" | "Inactive";
};

const initialServices: ServiceItem[] = [
  {
    id: 1,
    title: "Accounting and Bookkeeping",
    shortText:
      "We help businesses manage financial records, transactions, and accurate financial reports.",
    longText:
      "We offer comprehensive accounting and bookkeeping services to help your business stay organized, accurate, and fully compliant. This service covers daily transaction recording, bank reconciliation, accounts payable and receivable management, and preparation of financial reports.",
    action: "Publish",
    status: "Active",
  },
  {
    id: 2,
    title: "Tax Planning and Reporting",
    shortText:
      "We assist with tax planning, calculation, administration, and reporting.",
    longText:
      "We offer strategic tax planning and reporting services to help your business stay compliant while minimizing unnecessary tax burdens.",
    action: "Draft",
    status: "Inactive",
  },
  {
    id: 3,
    title: "Business Consulting and Audit Support",
    shortText:
      "We help businesses improve performance, make informed decisions, and overcome challenges.",
    longText:
      "We offer business consulting and audit support services to help you make sound decisions and stay prepared for every stage of your business journey.",
    action: "Publish",
    status: "Active",
  },
  {
    id: 4,
    title: "Why choose Wiweka Management?",
    shortText:
      "We provide professional, reliable, and personalized business solutions to support your company's sustainable growth.",
    longText: "-",
    action: "Draft",
    status: "Inactive",
  },
];

export default function ServiceDashboard() {
  const [services, setServices] = useState<ServiceItem[]>(initialServices);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [shortText, setShortText] = useState("");
  const [longText, setLongText] = useState("");

  // Publish dan Draft
  const handleAction = (
    id: number,
    action: "Publish" | "Draft"
  ) => {
    setServices((prev) =>
      prev.map((service) =>
        service.id === id
          ? {
              ...service,
              action,
              status: action === "Publish" ? "Active" : "Inactive",
            }
          : service
      )
    );
  };

  // Tambah Service
  const handleAddService = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim() || !shortText.trim()) return;

    const newService: ServiceItem = {
      id: Date.now(),
      title: title.trim(),
      shortText: shortText.trim(),
      longText: longText.trim() || "-",
      action: "Draft",
      status: "Inactive",
    };

    setServices((prev) => [...prev, newService]);

    setTitle("");
    setShortText("");
    setLongText("");
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-royalblue font-inter text-black">
      <main className="min-w-0 overflow-x-auto p-6 md:p-10">
        <div className="mx-auto w-full max-w-[1123px] pt-10">

          {/* Add Button */}
          <div className="mb-4 flex justify-start">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-[#0088ff] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0074dc]"
            >
              Add <span className="text-lg leading-none">+</span>
            </button>
          </div>

          {/* SERVICE TABLE */}
          <div className="overflow-hidden rounded border border-silver bg-white shadow-sm">
            <table className="w-full min-w-[850px] table-fixed border-collapse text-left">
              <thead>
                <tr className="bg-[#f2f2f2] text-xs font-semibold text-black">
                  <th className="w-[19%] border border-silver px-4 py-3.5">
                    Title
                  </th>
                  <th className="w-[21%] border border-silver px-4 py-3.5">
                    Short Text
                  </th>
                  <th className="w-[32%] border border-silver px-4 py-3.5">
                    Long Text
                  </th>
                  <th className="w-[17%] border border-silver px-3 py-3.5 text-center">
                    Action
                  </th>
                  <th className="w-[11%] border border-silver px-3 py-3.5 text-center">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {services.map((service) => (
                  <tr
                    key={service.id}
                    className="bg-white transition-colors hover:bg-[#f8faff]"
                  >
                    <td className="break-words border border-silver px-4 py-5 align-middle text-sm font-bold leading-6 text-[#13264d]">
                      {service.title}
                    </td>

                    <td className="break-words border border-silver px-4 py-5 align-middle text-xs leading-6 text-[#6b7280]">
                      {service.shortText}
                    </td>

                    <td className="whitespace-pre-line break-words border border-silver px-4 py-5 align-middle text-xs leading-6 text-[#333333]">
                      {service.longText}
                    </td>

                    <td className="border border-silver px-2 py-5 align-middle">
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleAction(service.id, "Publish")
                          }
                          className={`rounded-md px-3 py-2 text-xs font-medium transition ${
                            service.action === "Publish"
                              ? "bg-[#3755ba] text-white"
                              : "bg-[#e5e5e5] text-[#333333] hover:bg-[#d5d5d5]"
                          }`}
                        >
                          Publish
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleAction(service.id, "Draft")
                          }
                          className={`rounded-md px-3 py-2 text-xs font-medium transition ${
                            service.action === "Draft"
                              ? "bg-[#3755ba] text-white"
                              : "bg-[#e5e5e5] text-[#333333] hover:bg-[#d5d5d5]"
                          }`}
                        >
                          Draft
                        </button>
                      </div>
                    </td>

                    <td className="border border-silver px-2 py-5 text-center align-middle">
                      <span
                        className={`inline-flex min-w-[75px] items-center justify-center rounded-md border px-2 py-2 text-xs font-semibold ${
                          service.status === "Active"
                            ? "border-[#3cb371] bg-[#98e6c0] text-[#176b45]"
                            : "border-[#dc3545] bg-[#f8c9ce] text-[#c82333]"
                        }`}
                      >
                        {service.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {services.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-10 text-center text-gray-500"
                    >
                      Belum ada service.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add Service Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#13264d]">
                Add Service
              </h2>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-2xl text-[#777777] hover:text-black"
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddService} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#333333]">
                  Title
                </label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter service title"
                  className="w-full rounded-lg border border-[#cccccc] px-3 py-2.5 text-sm text-black outline-none focus:border-[#3755ba]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#333333]">
                  Short Text
                </label>

                <textarea
                  value={shortText}
                  onChange={(e) => setShortText(e.target.value)}
                  placeholder="Enter short description"
                  rows={3}
                  className="w-full resize-y rounded-lg border border-[#cccccc] px-3 py-2.5 text-sm text-black outline-none focus:border-[#3755ba]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#333333]">
                  Long Text
                </label>

                <textarea
                  value={longText}
                  onChange={(e) => setLongText(e.target.value)}
                  placeholder="Enter detailed description"
                  rows={5}
                  className="w-full resize-y rounded-lg border border-[#cccccc] px-3 py-2.5 text-sm text-black outline-none focus:border-[#3755ba]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-[#cccccc] px-4 py-2 text-sm text-[#333333] hover:bg-[#f2f2f2]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#3755ba] px-5 py-2 text-sm font-medium text-white hover:bg-[#2c44ca]"
                >
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

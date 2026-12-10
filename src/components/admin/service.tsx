
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import SideBar from "./sidebar";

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
      "We offer comprehensive accounting and bookkeeping services to help your business stay organized, accurate, and fully compliant. This service covers daily transaction recording, bank reconciliation, accounts payable and receivable management, and the preparation of monthly and annual financial reports — including balance sheets, income statements, and cash flow reports.\n\nBacked by a team experienced in handling businesses across Indonesia, you no longer need to worry about managing your own books or keeping up with Indonesian accounting standards (PSAK). We make sure every transaction is recorded correctly and your reports are always ready — whether for management review, investors, or tax purposes.",
    action: "Publish",
    status: "Active",
  },
  {
    id: 2,
    title: "Tax Planning and Reporting",
    shortText:
      "We assist with tax planning, calculation, administration, and reporting.",
    longText:
      "We offer strategic tax planning and reporting services to help your business stay compliant while minimizing unnecessary tax burdens. This service covers monthly and annual tax calculations, tax return preparation and filing, tax planning strategies tailored to your business structure, and ongoing monitoring of regulatory changes that may affect your obligations.",
    action: "Draft",
    status: "Inactive",
  },
  {
    id: 3,
    title: "Business Consulting and Audit Support",
    shortText:
      "We help businesses improve performance, make informed decisions, and overcome challenges.",
    longText:
      "We offer business consulting and audit support services to help you make sound decisions and stay prepared for every stage of your business journey. This service includes financial and operational advisory, business process improvement, financial statement review prior to audit, and direct assistance during the audit process — from document preparation to liaising with external auditors.",
    action: "Publish",
    status: "Active",
  },
  {
    id: 4,
    title: "Why choose Wiweka Management?",
    shortText:
      "We provide professional, reliable, and personalized business solutions to support your company's sustainable growth.",
    longText: "",
    action: "Draft",
    status: "Inactive",
  },
];

const ServiceDashboard = () => {
  const [services, setServices] = useState<ServiceItem[]>(initialServices);

  const [showModal, setShowModal] = useState(false);

  const [newService, setNewService] = useState({
    title: "",
    shortText: "",
    longText: "",
  });

  // PUBLISH / DRAFT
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

  // ADD SERVICE
  const handleAddService = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const service: ServiceItem = {
      id: Date.now(),
      title: newService.title,
      shortText: newService.shortText,
      longText: newService.longText,
      action: "Draft",
      status: "Inactive",
    };

    setServices((prev) => [...prev, service]);

    setNewService({
      title: "",
      shortText: "",
      longText: "",
    });

    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-royalblue font-inter">

      {/* SIDEBAR */}
      <SideBar />

      {/* MAIN CONTENT */}
      <main className="ml-[15rem] min-h-screen px-6 pb-10 pt-[6.875rem]">

        <div className="mx-auto w-full max-w-[70.188rem]">

          {/* ADD BUTTON */}
          <div className="mb-6 flex items-center justify-between">

            <h1 className="text-xl font-semibold text-white">
              Service Management
            </h1>

            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="
                flex h-[1.875rem] items-center justify-center
                gap-2 rounded-lg bg-dodgerblue
                px-4 text-xs font-medium text-white
                transition hover:bg-royalblue
              "
            >
              <span>Add</span>
              <span className="text-base">+</span>
            </button>

          </div>

          {/* SERVICE TABLE */}
          <div className="w-full overflow-hidden rounded-md border border-[#cbd5e1] bg-white shadow-sm">

            <div className="w-full overflow-x-auto">

              <table className="w-full min-w-[1050px] table-fixed border-collapse text-left text-xs">

                {/* TABLE HEADER */}
                <thead>
                  <tr className="bg-[#f3f4f6] text-gray-900">

                    <th className="w-[18%] border border-[#d1d5db] px-3 py-3 font-semibold">
                      Title
                    </th>

                    <th className="w-[19%] border border-[#d1d5db] px-3 py-3 font-semibold">
                      Short Text
                    </th>

                    <th className="w-[33%] border border-[#d1d5db] px-3 py-3 font-semibold">
                      Long Text
                    </th>

                    <th className="w-[16%] border border-[#d1d5db] px-3 py-3 font-semibold">
                      Action
                    </th>

                    <th className="w-[14%] border border-[#d1d5db] px-3 py-3 font-semibold">
                      Status
                    </th>

                  </tr>
                </thead>

                {/* TABLE BODY */}
                <tbody>

                  {services.map((service) => (

                    <tr
                      key={service.id}
                      className="align-top transition-colors hover:bg-[#fafafa]"
                    >

                      {/* TITLE */}
                      <td className="border border-[#d1d5db] px-3 py-4">

                        <p className="text-lg font-semibold leading-7 text-midnightblue">
                          {service.title}
                        </p>

                      </td>

                      {/* SHORT TEXT */}
                      <td className="border border-[#d1d5db] px-3 py-4">

                        <p className="leading-6 text-slategray">
                          {service.shortText}
                        </p>

                      </td>

                      {/* LONG TEXT */}
                      <td className="border border-[#d1d5db] px-3 py-4">

                        <div className="max-h-[280px] overflow-y-auto whitespace-pre-line leading-5 text-gray-900">
                          {service.longText || "-"}
                        </div>

                      </td>

                      {/* ACTION */}
                      <td className="border border-[#d1d5db] px-3 py-4">

                        <div className="flex flex-wrap items-center gap-2">

                          <button
                            type="button"
                            onClick={() =>
                              handleAction(service.id, "Publish")
                            }
                            className={`
                              rounded-lg px-3 py-2 text-xs font-medium
                              transition
                              ${
                                service.action === "Publish"
                                  ? "bg-[#d1fae5] text-[#047857]"
                                  : "bg-[#e5e7eb] text-gray-700 hover:bg-[#d1fae5]"
                              }
                            `}
                          >
                            Publish
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleAction(service.id, "Draft")
                            }
                            className={`
                              rounded-lg px-3 py-2 text-xs font-medium
                              transition
                              ${
                                service.action === "Draft"
                                  ? "bg-[#fee2e2] text-[#b91c1c]"
                                  : "bg-[#e5e7eb] text-gray-700 hover:bg-[#fee2e2]"
                              }
                            `}
                          >
                            Draft
                          </button>

                        </div>

                      </td>

                      {/* STATUS */}
                      <td className="border border-[#d1d5db] px-3 py-4 text-center">

                        <span
                          className={`
                            inline-flex items-center justify-center
                            rounded border px-3 py-2
                            text-xs font-medium
                            ${
                              service.status === "Active"
                                ? "border-[#6ee7b7] bg-[#a7f3d0] text-[#047857]"
                                : "border-[#fca5a5] bg-[#fecdd3] text-[#b91c1c]"
                            }
                          `}
                        >
                          {service.status}
                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* TOTAL SERVICE */}
          <div className="mt-4 text-sm text-white">
            Total Services: {services.length}
          </div>

        </div>

      </main>

      {/* ADD SERVICE MODAL */}
      {showModal && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-[550px] rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-xl font-semibold text-midnightblue">
                Add New Service
              </h2>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-2xl text-gray-500 hover:text-black"
                aria-label="Close modal"
              >
                ×
              </button>

            </div>

            <form
              onSubmit={handleAddService}
              className="flex flex-col gap-4"
            >

              {/* TITLE */}
              <div>

                <label className="mb-2 block text-sm font-medium text-gray-900">
                  Title
                </label>

                <input
                  type="text"
                  required
                  value={newService.title}
                  onChange={(e) =>
                    setNewService({
                      ...newService,
                      title: e.target.value,
                    })
                  }
                  placeholder="Enter service title"
                  className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-dodgerblue"
                />

              </div>

              {/* SHORT TEXT */}
              <div>

                <label className="mb-2 block text-sm font-medium text-gray-900">
                  Short Text
                </label>

                <textarea
                  required
                  rows={3}
                  value={newService.shortText}
                  onChange={(e) =>
                    setNewService({
                      ...newService,
                      shortText: e.target.value,
                    })
                  }
                  placeholder="Enter short description"
                  className="w-full resize-none rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-dodgerblue"
                />

              </div>

              {/* LONG TEXT */}
              <div>

                <label className="mb-2 block text-sm font-medium text-gray-900">
                  Long Text
                </label>

                <textarea
                  required
                  rows={5}
                  value={newService.longText}
                  onChange={(e) =>
                    setNewService({
                      ...newService,
                      longText: e.target.value,
                    })
                  }
                  placeholder="Enter full description"
                  className="w-full resize-y rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-dodgerblue"
                />

              </div>

              {/* BUTTON */}
              <div className="mt-2 flex justify-end gap-3">

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-gray-300 px-5 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-dodgerblue px-5 py-2 text-sm font-medium text-white hover:bg-royalblue"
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
};

export default ServiceDashboard;


"use client";

import { useState } from "react";

type ReviewItem = {
  id: number;
  name: string;
  description: string;
  action: "Publish" | "Draft";
  status: "Active" | "Inactive";
};

const initialReviews: ReviewItem[] = [
  {
    id: 1,
    name: "Budi Santoso",
    description:
      "Wiweka Management provides professional and responsive services. Their team has been incredibly helpful in managing our tax obligations and financial reporting. Highly recommended!",
    action: "Publish",
    status: "Active",
  },
  {
    id: 2,
    name: "Fajar Nugroho",
    description:
      "Excellent service and professional team. They helped our company manage financial reports efficiently.",
    action: "Publish",
    status: "Active",
  },
  {
    id: 3,
    name: "Adhi Pratama",
    description:
      "Very helpful consulting service. The team provided clear explanations and professional solutions.",
    action: "Draft",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Feni Lestari",
    description:
      "Great experience working with Wiweka Management. Highly recommended for business consulting.",
    action: "Publish",
    status: "Active",
  },
];

export default function ReviewDashboard() {
  const [reviews, setReviews] =
    useState<ReviewItem[]>(initialReviews);

  const [showModal, setShowModal] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [description, setDescription] = useState("");

  // OPEN MODAL
  const handleAdd = () => {
    setCustomerName("");
    setDescription("");
    setShowModal(true);
  };

  // CLOSE MODAL
  const handleClose = () => {
    setShowModal(false);
    setCustomerName("");
    setDescription("");
  };

  // SAVE REVIEW
  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!customerName.trim() || !description.trim()) return;

    const newReview: ReviewItem = {
      id: Date.now(),
      name: customerName.trim(),
      description: description.trim(),
      action: "Draft",
      status: "Inactive",
    };

    setReviews((previous) => [...previous, newReview]);

    setCustomerName("");
    setDescription("");
    setShowModal(false);
  };

  // PUBLISH / DRAFT
  const handleAction = (
    id: number,
    action: "Publish" | "Draft"
  ) => {
    setReviews((previous) =>
      previous.map((review) =>
        review.id === id
          ? {
              ...review,
              action,
              status:
                action === "Publish" ? "Active" : "Inactive",
            }
          : review
      )
    );
  };

  return (
    <div className="min-h-screen w-full bg-royalblue font-inter text-black">
      <main className="min-h-screen w-full overflow-x-auto p-6 md:p-10">
        <div className="mx-auto w-full max-w-[1123px] pt-10">

          {/* ADD BUTTON */}
          <div className="mb-4 flex justify-start">
            <button
              type="button"
              onClick={handleAdd}
              className="flex items-center gap-2 rounded-lg bg-[#0088ff] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#0074dc]"
            >
              Add <span className="text-lg leading-none">+</span>
            </button>
          </div>

          {/* REVIEW TABLE */}
          <div className="overflow-x-auto rounded border border-silver bg-white shadow-sm">
            <table className="w-full min-w-[850px] table-fixed border-collapse text-left">
              <thead>
                <tr className="bg-[#f2f2f2] text-xs font-semibold text-black">
                  <th className="w-[25%] border border-silver px-4 py-3.5">
                    Customer Name
                  </th>

                  <th className="w-[42%] border border-silver px-4 py-3.5">
                    Description
                  </th>

                  <th className="w-[20%] border border-silver px-3 py-3.5 text-center">
                    Action
                  </th>

                  <th className="w-[13%] border border-silver px-3 py-3.5 text-center">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {reviews.map((review) => (
                  <tr
                    key={review.id}
                    className="bg-white transition-colors hover:bg-[#f8faff]"
                  >
                    <td className="break-words border border-silver px-4 py-5 align-middle text-sm font-bold leading-6 text-[#13264d]">
                      {review.name}
                    </td>

                    <td className="break-words border border-silver px-4 py-5 align-middle text-xs leading-6 text-[#333333]">
                      {review.description}
                    </td>

                    <td className="border border-silver px-2 py-5 align-middle">
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleAction(review.id, "Publish")
                          }
                          className={`rounded-md px-3 py-2 text-xs font-medium transition ${
                            review.action === "Publish"
                              ? "bg-[#3755ba] text-white"
                              : "bg-[#e5e5e5] text-[#333333] hover:bg-[#d5d5d5]"
                          }`}
                        >
                          Publish
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleAction(review.id, "Draft")
                          }
                          className={`rounded-md px-3 py-2 text-xs font-medium transition ${
                            review.action === "Draft"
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
                          review.status === "Active"
                            ? "border-[#3cb371] bg-[#98e6c0] text-[#176b45]"
                            : "border-[#dc3545] bg-[#f8c9ce] text-[#c82333]"
                        }`}
                      >
                        {review.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {reviews.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-10 text-center text-gray-500"
                    >
                      No reviews available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* ADD REVIEW MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

            {/* MODAL HEADER */}
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#13264d]">
                Add New Review
              </h2>

              <button
                type="button"
                onClick={handleClose}
                className="text-2xl text-[#777777] transition hover:text-black"
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>

            {/* MODAL FORM */}
            <form onSubmit={handleSave} className="space-y-4">

              {/* CUSTOMER NAME */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#333333]">
                  Customer Name
                </label>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) =>
                    setCustomerName(e.target.value)
                  }
                  placeholder="Enter customer name"
                  className="w-full rounded-lg border border-[#cccccc] px-3 py-2.5 text-sm text-black outline-none transition focus:border-[#3755ba]"
                  required
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#333333]">
                  Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                  placeholder="Enter customer review"
                  rows={5}
                  className="w-full resize-y rounded-lg border border-[#cccccc] px-3 py-2.5 text-sm text-black outline-none transition focus:border-[#3755ba]"
                  required
                />
              </div>

              {/* MODAL FOOTER */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-lg border border-[#cccccc] px-4 py-2 text-sm text-[#333333] transition hover:bg-[#f2f2f2]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#3755ba] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#2c44ca]"
                >
                  Save Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

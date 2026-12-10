"use client";

import { useState } from "react";
import Sidebar from "./sidebar";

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
      "Wiweka Management provides professional and responsive services. Their team has been incredibly helpful in managing our tax obligations and financial reporting. Highly recommended!",
    action: "Publish",
    status: "Active",
  },
  {
    id: 3,
    name: "Adhi Pratama",
    description:
      "Wiweka Management provides professional and responsive services. Their team has been incredibly helpful in managing our tax obligations and financial reporting. Highly recommended!",
    action: "Draft",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Feni Lestari",
    description:
      "Wiweka Management provides professional and responsive services. Their team has been incredibly helpful in managing our tax obligations and financial reporting. Highly recommended!",
    action: "Publish",
    status: "Active",
  },
];

export default function ReviewDashboard() {
  const [reviews, setReviews] = useState<ReviewItem[]>(initialReviews);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [description, setDescription] = useState("");

  // Mengubah Publish dan Draft
  const handleAction = (id: number, action: "Publish" | "Draft") => {
    setReviews((prev) =>
      prev.map((review) =>
        review.id === id
          ? {
              ...review,
              action,
              status: action === "Publish" ? "Active" : "Inactive",
            }
          : review
      )
    );
  };

  // Menambahkan review baru
  const handleAddReview = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!customerName.trim() || !description.trim()) {
      return;
    }

    const newReview: ReviewItem = {
      id: Date.now(),
      name: customerName,
      description,
      action: "Draft",
      status: "Inactive",
    };

    setReviews((prev) => [...prev, newReview]);

    setCustomerName("");
    setDescription("");
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#3755ba] font-inter">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="min-h-screen px-5 pb-10 pt-10 md:ml-[15rem] md:px-8">
        <div className="mx-auto w-full max-w-[1200px]">
          {/* Page Title */}
          <div className="mb-8 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">
              Customer Review
            </h1>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 rounded-lg bg-[#0088ff] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#0074dc]"
            >
              Add
              <span className="text-lg leading-none">+</span>
            </button>
          </div>

          {/* Review Table */}
          <div className="overflow-hidden rounded-lg border border-[#c5c5c5] bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#f2f2f2] text-xs font-semibold text-black">
                    <th className="w-[20%] border border-[#c5c5c5] px-3 py-4">
                      Title
                    </th>

                    <th className="w-[40%] border border-[#c5c5c5] px-3 py-4">
                      Description
                    </th>

                    <th className="w-[20%] border border-[#c5c5c5] px-3 py-4 text-center">
                      Action
                    </th>

                    <th className="w-[20%] border border-[#c5c5c5] px-3 py-4 text-center">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {reviews.map((review) => (
                    <tr key={review.id} className="bg-white">
                      <td className="border border-[#c5c5c5] px-3 py-4 align-middle font-semibold text-[#13264d]">
                        {review.name}
                      </td>

                      <td className="border border-[#c5c5c5] px-3 py-4 align-middle leading-7 text-[#333333]">
                        {review.description}
                      </td>

                      <td className="border border-[#c5c5c5] px-3 py-4 align-middle">
                        <div className="flex flex-wrap items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleAction(review.id, "Publish")
                            }
                            className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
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
                            className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                              review.action === "Draft"
                                ? "bg-[#3755ba] text-white"
                                : "bg-[#e5e5e5] text-[#333333] hover:bg-[#d5d5d5]"
                            }`}
                          >
                            Draft
                          </button>
                        </div>
                      </td>

                      <td className="border border-[#c5c5c5] px-3 py-4 text-center align-middle">
                        <span
                          className={`inline-flex min-w-[82px] items-center justify-center rounded border px-3 py-2 text-xs font-medium ${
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
                        className="px-4 py-10 text-center text-[#777777]"
                      >
                        Belum ada review.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* Add Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#13264d]">
                Add Review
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

            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#333333]">
                  Customer Name
                </label>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter customer name"
                  className="w-full rounded-lg border border-[#cccccc] px-3 py-2.5 text-sm text-black outline-none focus:border-[#3755ba]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#333333]">
                  Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter customer review"
                  rows={4}
                  className="w-full resize-y rounded-lg border border-[#cccccc] px-3 py-2.5 text-sm text-black outline-none focus:border-[#3755ba]"
                  required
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
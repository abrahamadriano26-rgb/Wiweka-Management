
"use client";

import LoginForm from "@/components/admin/login";

export default function HomePage() {
  const handleLoginSuccess = () => {
    window.location.href = "/service";
  };

  return (
    <LoginForm onLoginSuccess={handleLoginSuccess} />
  );
}

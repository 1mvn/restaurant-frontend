'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getMe, getToken, removeToken } from "@/lib/api";
import Loading from "@/components/Loading";

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();

    if (!token) {
      router.replace("/sign-in");
      return;
    }

    getMe(token)
      .then((user) => {
        if (user.role === "SUPER_ADMIN") {
          setLoading(false);
        } else {
          router.replace("/");
        }
      })
      .catch(() => {
        removeToken();
        router.replace("/sign-in");
      });
  }, [router]);

  if (loading) {
    return <Loading />;
  }

  return (
    <section className="flex min-h-[calc(100vh-200px)] items-center justify-center bg-[#f3f3f3]">
      <h1 className="text-4xl font-bold text-black">Super Admin Page</h1>
    </section>
  );
}
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const menus = [
    {
      title: "Dashboard",
      url: "/dashboard",
    },
    {
      title: "Paket Wisata",
      url: "/dashboard/paket",
    },
    {
      title: "User",
      url: "/dashboard/user",
    },
    {
      title: "Transaksi",
      url: "/dashboard/transaksi",
    },
  ];

  return (
    <div
      className="bg-dark text-white position-fixed"
      style={{
        width: "250px",
        height: "100vh",
        left: 0,
        top: 0,
      }}
    >
      <div className="p-4 border-bottom">
        <h4 className="fw-bold m-0">
          Admin Pariwisata
        </h4>
      </div>

      <div className="p-3">
        {menus.map((menu) => (
          <Link
            key={menu.url}
            href={menu.url}
            className={`d-block text-decoration-none text-white p-2 rounded mb-2 ${
              pathname === menu.url ? "bg-primary" : ""
            }`}
          >
            {menu.title}
          </Link>
        ))}

        <hr />

        <button
          className="btn btn-danger w-100"
          onClick={() => {
            localStorage.removeItem("user");
            router.push("/");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
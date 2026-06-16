"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [nama, setNama] = useState("Admin");

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (user) {
      const data = JSON.parse(user);
      setNama(data.nama || "Admin");
    }
  }, []);

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm">
      <div className="container-fluid px-4">
        <span className="navbar-brand fw-bold">
          Dashboard
        </span>

        <div className="ms-auto">
          Selamat Datang, <b>{nama}</b>
        </div>
      </div>
    </nav>
  );
}
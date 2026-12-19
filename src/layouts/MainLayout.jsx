import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  return (
    <div className="app-shell min-h-screen">
      <Navbar
        setIsModalOpen={setIsModalOpen}
        search={search}
        setSearch={setSearch}
      />
      <Outlet context={{ isModalOpen, setIsModalOpen, search, setSearch }} />
    </div>
  );
}

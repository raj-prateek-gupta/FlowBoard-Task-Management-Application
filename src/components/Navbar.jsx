import {
  AppstoreOutlined,
  HomeOutlined,
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";

export default function Navbar({ setIsModalOpen, search, setSearch }) {
  const location = useLocation();
  const isBoard = /^\/boards\/[^/]+/.test(location.pathname);
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link to="/boards" className="brand">
          <span className="brand-mark">
            <AppstoreOutlined />
          </span>
          <span>flowboard</span>
        </Link>
        <div className="nav-center">
          <Link to="/boards" className={`nav-link ${!isBoard ? "active" : ""}`}>
            <HomeOutlined /> Boards
          </Link>
          <label className="search-box">
            <SearchOutlined />
            <input
              aria-label="Search boards or cards"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isBoard ? "Search cards…" : "Search boards…"}
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                ×
              </button>
            )}
          </label>
        </div>
        <div className="nav-actions">
          <button
            className="primary-button nav-create"
            onClick={() => setIsModalOpen(true)}
          >
            <PlusOutlined /> <span>Create board</span>
          </button>
          <div className="avatar" title="Your Trello account">
            PR
          </div>
        </div>
      </div>
    </header>
  );
}

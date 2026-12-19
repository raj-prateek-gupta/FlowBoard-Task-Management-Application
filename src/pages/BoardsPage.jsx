import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useOutletContext } from "react-router-dom";
import { Alert, Spin, message } from "antd";
import BoardCard from "../components/BoardCard";
import CreateBoardCard from "../components/CreateBoardCard";

export default function BoardsPage() {
  const { isModalOpen, setIsModalOpen, search } = useOutletContext();
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const apikey = import.meta.env.VITE_TRELLO_API_KEY;
  const apitoken = import.meta.env.VITE_TRELLO_TOKEN;
  const getBoards = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      if (!apikey || !apitoken)
        throw new Error(
          "Trello credentials are missing. Add VITE_TRELLO_API_KEY and VITE_TRELLO_TOKEN to your .env file.",
        );
      const { data } = await axios.get(
        "https://api.trello.com/1/members/me/boards",
        { params: { key: apikey, token: apitoken, filter: "open" } },
      );
      setBoards(data);
    } catch (e) {
      setError(
        e.message || e.response?.data?.message || "Unable to load boards.",
      );
    } finally {
      setLoading(false);
    }
  }, [apikey, apitoken]);
  useEffect(() => {
    getBoards();
  }, [getBoards]);
  const filtered = useMemo(
    () =>
      boards.filter((b) =>
        b.name.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [boards, search],
  );
  return (
    <main className="page-wrap">
      <section className="page-heading">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1>Your boards</h1>
          <p className="subheading">
            A clear view of everything your team is working on.
          </p>
        </div>
        <div className="board-count">
          {boards.length} {boards.length === 1 ? "board" : "boards"}
        </div>
      </section>
      {loading ? (
        <div className="loading-panel">
          <Spin size="large" />
          <span>Loading your workspace…</span>
        </div>
      ) : error ? (
        <Alert
          type="error"
          showIcon
          message="Couldn't load your boards"
          description={error}
          action={
            <button className="text-action" onClick={getBoards}>
              Try again
            </button>
          }
        />
      ) : filtered.length ? (
        <>
          <div className="section-label">
            ALL BOARDS <span>{filtered.length}</span>
          </div>
          <BoardCard data={filtered} />
        </>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">▦</div>
          <h2>{search ? "No matching boards" : "Your workspace is ready"}</h2>
          <p>
            {search
              ? "Try a different search term."
              : "Create your first board to start organizing work."}
          </p>
          {!search && (
            <button
              className="primary-button"
              onClick={() => setIsModalOpen(true)}
            >
              {" "}
              <span>＋</span> Create your first board
            </button>
          )}
        </div>
      )}
      <CreateBoardCard
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        apikey={apikey}
        apitoken={apitoken}
        onCreated={getBoards}
      />
    </main>
  );
}

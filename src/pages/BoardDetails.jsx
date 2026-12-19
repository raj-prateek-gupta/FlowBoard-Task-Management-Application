import axios from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useOutletContext, useParams, useNavigate } from "react-router-dom";
import { Alert, Spin, message } from "antd";
import { ArrowLeftOutlined, ReloadOutlined } from "@ant-design/icons";
import ListContainer from "../components/ListContainer";
import CreateList from "../components/CreateList";

export default function BoardDetails() {
  const { boardId } = useParams();
  const navigate = useNavigate();
  const { search } = useOutletContext();
  const [lists, setLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [board, setBoard] = useState(null);
  const key = import.meta.env.VITE_TRELLO_API_KEY;
  const token = import.meta.env.VITE_TRELLO_TOKEN;
  const params = { key, token };
  const getCards = useCallback(
    async (listId) => {
      const { data } = await axios.get(
        `https://api.trello.com/1/lists/${listId}/cards`,
        { params },
      );
      return data;
    },
    [key, token],
  );
  const getLists = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      if (!key || !token)
        throw new Error(
          "Trello credentials are missing. Check your .env file.",
        );
      const [listResponse, boardResponse] = await Promise.all([
        axios.get(`https://api.trello.com/1/boards/${boardId}/lists`, {
          params: { ...params, filter: "open" },
        }),
        axios.get(`https://api.trello.com/1/boards/${boardId}`, { params }),
      ]);
      const withCards = await Promise.all(
        listResponse.data.map(async (list) => ({
          ...list,
          cards: await getCards(list.id),
        })),
      );
      setLists(withCards);
      setBoard(boardResponse.data);
    } catch (e) {
      setError(
        e.response?.data?.message || e.message || "Unable to load this board.",
      );
    } finally {
      setLoading(false);
    }
  }, [boardId, key, token, getCards]);
  useEffect(() => {
    getLists();
  }, [getLists]);
  const createList = async (name) => {
    try {
      await axios.post("https://api.trello.com/1/lists", null, {
        params: { ...params, name, idBoard: boardId },
      });
      message.success("List added");
      await getLists();
      return true;
    } catch (e) {
      message.error(e.response?.data?.message || "Could not add list");
      return false;
    }
  };
  const archiveList = async (id) => {
    try {
      await axios.put(`https://api.trello.com/1/lists/${id}/closed`, null, {
        params: { ...params, value: true },
      });
      message.success("List archived");
      await getLists();
      return true;
    } catch (e) {
      message.error("Could not archive list");
      return false;
    }
  };
  const createCard = async (name, listId) => {
    try {
      await axios.post("https://api.trello.com/1/cards", null, {
        params: { ...params, name, idList: listId },
      });
      message.success("Card added");
      await getLists();
      return true;
    } catch (e) {
      message.error(e.response?.data?.message || "Could not add card");
      return false;
    }
  };
  const deleteCard = async (id) => {
    try {
      await axios.delete(`https://api.trello.com/1/cards/${id}`, { params });
      message.success("Card deleted");
      await getLists();
      return true;
    } catch (e) {
      message.error("Could not delete card");
      return false;
    }
  };
  const getCheckLists = async (id) => {
    try {
      return (
        await axios.get(`https://api.trello.com/1/cards/${id}/checklists`, {
          params,
        })
      ).data;
    } catch {
      return [];
    }
  };
  const createCheckList = async (id, name) => {
    try {
      await axios.post(
        `https://api.trello.com/1/cards/${id}/checklists`,
        null,
        { params: { ...params, name } },
      );
      return true;
    } catch (e) {
      message.error("Could not create checklist");
      return false;
    }
  };
  const deleteChecKList = async (id) => {
    try {
      await axios.delete(`https://api.trello.com/1/checklists/${id}`, {
        params,
      });
      return true;
    } catch {
      message.error("Could not delete checklist");
      return false;
    }
  };
  const getCheckItems = async (id) => {
    try {
      return (
        await axios.get(
          `https://api.trello.com/1/checklists/${id}/checkItems`,
          { params },
        )
      ).data;
    } catch {
      return [];
    }
  };
  const createCheckItems = async (id, name) => {
    try {
      await axios.post(
        `https://api.trello.com/1/checklists/${id}/checkItems`,
        null,
        { params: { ...params, name } },
      );
      return true;
    } catch {
      message.error("Could not add item");
      return false;
    }
  };
  const deleteCheckItem = async (checklistId, itemId) => {
    try {
      await axios.delete(
        `https://api.trello.com/1/checklists/${checklistId}/checkItems/${itemId}`,
        { params },
      );
      return true;
    } catch {
      message.error("Could not delete item");
      return false;
    }
  };
  const updateCheckItem = async (cardId, itemId, state) => {
    try {
      await axios.put(
        `https://api.trello.com/1/cards/${cardId}/checkItem/${itemId}`,
        null,
        { params: { ...params, state } },
      );
      return true;
    } catch {
      message.error("Could not update item");
      return false;
    }
  };
  const visibleLists = useMemo(
    () =>
      lists.filter(
        (l) =>
          !search.trim() ||
          l.name.toLowerCase().includes(search.trim().toLowerCase()) ||
          (l.cards || []).some((c) =>
            c.name.toLowerCase().includes(search.trim().toLowerCase()),
          ),
      ),
    [lists, search],
  );
  return (
    <main
      className="board-page"
      style={
        board?.prefs?.backgroundImage
          ? {
              backgroundImage: `linear-gradient(#14202ccc,#14202ccc),url(${board.prefs.backgroundImage})`,
            }
          : {}
      }
    >
      <div className="board-page-heading">
        <button className="back-button" onClick={() => navigate("/boards")}>
          <ArrowLeftOutlined /> All boards
        </button>
        <div className="board-title-row">
          <div>
            <p className="eyebrow">BOARD WORKSPACE</p>
            <h1>{board?.name || "Board"}</h1>
            <p className="subheading">
              Organize tasks, track progress, and keep work moving.
            </p>
          </div>
          <button
            className="refresh-button"
            onClick={getLists}
            disabled={loading}
          >
            <ReloadOutlined /> Refresh
          </button>
        </div>
      </div>
      {loading ? (
        <div className="loading-panel board-loading">
          <Spin size="large" />
          <span>Loading lists and cards…</span>
        </div>
      ) : error ? (
        <div className="board-error">
          <Alert
            type="error"
            showIcon
            message="Couldn't load this board"
            description={error}
          />
          <button className="primary-button" onClick={getLists}>
            Try again
          </button>
        </div>
      ) : (
        <div className="kanban-scroll">
          <div className="kanban-row">
            <ListContainer
              lists={visibleLists}
              archiveList={archiveList}
              createCard={createCard}
              deleteCard={deleteCard}
              getCheckLists={getCheckLists}
              createCheckList={createCheckList}
              deleteChecKList={deleteChecKList}
              getCheckItems={getCheckItems}
              createCheckItems={createCheckItems}
              deleteCheckItem={deleteCheckItem}
              updateCheckItem={updateCheckItem}
              search={search}
            />
            <CreateList createList={createList} />
            {search && !visibleLists.length && (
              <div className="empty-board-search">
                No lists or cards match “{search}”.
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

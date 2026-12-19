import { Link } from "react-router-dom";
import { ArrowRightOutlined } from "@ant-design/icons";

export default function BoardCard({ data }) {
  return (
    <div className="boards-grid">
      {data.map((board, index) => (
        <Link
          to={`/boards/${board.id}`}
          key={board.id}
          className="board-tile"
          style={{
            "--board-bg":
              board.prefs?.backgroundBottomColor ||
              board.prefs?.backgroundColor ||
              ["#315b78", "#4b647c", "#6a527e", "#47766c"][index % 4],
          }}
        >
          {board.prefs?.backgroundImage ? (
            <img
              src={board.prefs.backgroundImage}
              alt=""
              className="board-cover"
            />
          ) : (
            <div className="board-art">
              <span>{board.name.slice(0, 1).toUpperCase()}</span>
            </div>
          )}
          <div className="board-tile-info">
            <strong>{board.name}</strong>
            <ArrowRightOutlined />
          </div>
        </Link>
      ))}
    </div>
  );
}

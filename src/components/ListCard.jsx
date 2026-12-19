import { useState } from "react";
import { Button, Dropdown, Input, Modal, message } from "antd";
import {
  MoreOutlined,
  PlusOutlined,
  CloseOutlined,
  DeleteOutlined,
  AlignLeftOutlined,
} from "@ant-design/icons";
import CardDetail from "./CardDetail";
export default function ListCard({
  list,
  archiveList,
  createCard,
  deleteCard,
  getCheckLists,
  createCheckList,
  deleteChecKList,
  getCheckItems,
  createCheckItems,
  deleteCheckItem,
  updateCheckItem,
  search,
}) {
  const [showInput, setShowInput] = useState(false);
  const [cardName, setCardName] = useState("");
  const [adding, setAdding] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [selected, setSelected] = useState(null);
  const cards = (list.cards || []).filter((c) =>
    c.name.toLowerCase().includes((search || "").trim().toLowerCase()),
  );
  const add = async () => {
    if (!cardName.trim()) return;
    setAdding(true);
    try {
      if (await createCard(cardName.trim(), list.id)) {
        setCardName("");
        setShowInput(false);
      }
    } finally {
      setAdding(false);
    }
  };
  const remove = async (id) => {
    Modal.confirm({
      title: "Delete this card?",
      content: "This will permanently delete the card from Trello.",
      okText: "Delete card",
      okButtonProps: { danger: true },
      onOk: async () => {
        setDeleting(id);
        try {
          if (!(await deleteCard(id))) message.error("Could not delete card.");
        } finally {
          setDeleting(null);
        }
      },
    });
  };
  return (
    <section className="list-column">
      <header className="list-header">
        <div>
          <h2>{list.name}</h2>
          <span className="list-count">{list.cards?.length || 0}</span>
        </div>
        <Dropdown
          trigger={["click"]}
          menu={{
            items: [
              {
                key: "archive",
                label: "Archive list",
                danger: true,
                onClick: () =>
                  Modal.confirm({
                    title: "Archive this list?",
                    content: "The list will be closed in Trello.",
                    okText: "Archive",
                    onOk: () => archiveList(list.id),
                  }),
              },
            ],
          }}
        >
          <button className="icon-button" aria-label="List options">
            <MoreOutlined />
          </button>
        </Dropdown>
      </header>
      <div className="card-stack">
        {cards.map((card) => (
          <article
            key={card.id}
            className="task-card"
            onClick={() => setSelected(card)}
          >
            <div className="task-card-top">
              <span className="task-indicator" />
              <button
                className="delete-card"
                aria-label={`Delete ${card.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  remove(card.id);
                }}
              >
                {deleting === card.id ? (
                  <span className="tiny-spinner" />
                ) : (
                  <DeleteOutlined />
                )}
              </button>
            </div>
            <p>{card.name}</p>
            <div className="task-card-footer">
              <span>
                <AlignLeftOutlined /> Open details
              </span>
            </div>
          </article>
        ))}
        {!cards.length && search && (
          <p className="no-cards">No cards match your search.</p>
        )}
      </div>
      {!showInput ? (
        <button className="add-card-button" onClick={() => setShowInput(true)}>
          <PlusOutlined /> Add a card
        </button>
      ) : (
        <div className="add-card-form">
          <Input.TextArea
            autoFocus
            autoSize={{ minRows: 2, maxRows: 4 }}
            placeholder="Enter a title for this card…"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            onPressEnter={(e) => {
              if (!e.shiftKey) {
                e.preventDefault();
                add();
              }
            }}
          />
          <div className="form-actions">
            <Button type="primary" loading={adding} onClick={add}>
              Add card
            </Button>
            <Button
              type="text"
              icon={<CloseOutlined />}
              onClick={() => {
                setShowInput(false);
                setCardName("");
              }}
            />
          </div>
        </div>
      )}
      <CardDetail
        open={!!selected}
        onClose={() => setSelected(null)}
        card={selected}
        getCheckLists={getCheckLists}
        createCheckList={createCheckList}
        deleteChecKList={deleteChecKList}
        getCheckItems={getCheckItems}
        createCheckItems={createCheckItems}
        deleteCheckItem={deleteCheckItem}
        updateCheckItem={updateCheckItem}
      />
    </section>
  );
}

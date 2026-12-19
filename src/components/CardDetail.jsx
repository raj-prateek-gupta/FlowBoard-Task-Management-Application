import { useEffect, useState } from "react";
import { Modal, Input, Button, Progress, Spin, message } from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  CloseOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";

export default function CardDetail({
  open,
  onClose,
  card,
  getCheckLists,
  createCheckList,
  deleteChecKList,
  getCheckItems,
  createCheckItems,
  deleteCheckItem,
  updateCheckItem,
}) {
  const [lists, setLists] = useState([]);
  const [items, setItems] = useState({});
  const [loading, setLoading] = useState(false);
  const [listName, setListName] = useState("");
  const [itemName, setItemName] = useState("");
  const [active, setActive] = useState(null);
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState("");
  useEffect(() => {
    let alive = true;
    const load = async () => {
      if (!open || !card) return;
      setLoading(true);
      try {
        const data = await getCheckLists(card.id);
        const itemPairs = await Promise.all(
          data.map(async (l) => [l.id, await getCheckItems(l.id)]),
        );
        if (alive) {
          setLists(data);
          setItems(Object.fromEntries(itemPairs));
        }
      } finally {
        if (alive) setLoading(false);
      }
    };
    load();
    return () => {
      alive = false;
    };
  }, [open, card?.id]);
  const addList = async () => {
    if (!listName.trim()) return;
    setAdding(true);
    try {
      if (await createCheckList(card.id, listName.trim())) {
        const next = await getCheckLists(card.id);
        setLists(next);
        setListName("");
        message.success("Checklist created");
      }
    } finally {
      setAdding(false);
    }
  };
  const removeList = async (id) => {
    setBusy(id);
    try {
      if (await deleteChecKList(id)) {
        setLists((prev) => prev.filter((l) => l.id !== id));
        setItems((prev) => {
          const n = { ...prev };
          delete n[id];
          return n;
        });
      }
    } finally {
      setBusy("");
    }
  };
  const addItem = async (id) => {
    if (!itemName.trim()) return;
    setAdding(true);
    try {
      if (await createCheckItems(id, itemName.trim())) {
        const refreshed = await getCheckItems(id);
        setItems((prev) => ({ ...prev, [id]: refreshed }));
        setItemName("");
        setActive(null);
        message.success("Item added");
      }
    } finally {
      setAdding(false);
    }
  };
  const removeItem = async (listId, itemId) => {
    if (await deleteCheckItem(listId, itemId))
      setItems((prev) => ({
        ...prev,
        [listId]: (prev[listId] || []).filter((i) => i.id !== itemId),
      }));
  };
  const toggle = async (listId, item, checked) => {
    const state = checked ? "complete" : "incomplete";
    if (await updateCheckItem(card.id, item.id, state))
      setItems((prev) => ({
        ...prev,
        [listId]: (prev[listId] || []).map((i) =>
          i.id === item.id ? { ...i, state } : i,
        ),
      }));
  };
  return (
    <Modal
      title={
        <div className="card-modal-title">
          <span className="task-indicator" />
          {card?.name}
        </div>
      }
      open={open}
      onCancel={onClose}
      footer={null}
      width={680}
      destroyOnClose
    >
      <div className="checklist-modal-content">
        <div className="checklist-heading">
          <div>
            <p className="eyebrow">CARD DETAILS</p>
            <h3>Checklist</h3>
          </div>
          <div className="checklist-add">
            <Input
              size="middle"
              placeholder="New checklist name"
              value={listName}
              onChange={(e) => setListName(e.target.value)}
              onPressEnter={addList}
            />
            <Button
              type="primary"
              icon={<PlusOutlined />}
              loading={adding}
              onClick={addList}
            >
              Add
            </Button>
          </div>
        </div>
        {loading ? (
          <div className="modal-loading">
            <Spin />
            <span>Loading checklist…</span>
          </div>
        ) : !lists.length ? (
          <div className="checklist-empty">
            <CheckCircleOutlined />
            <p>No checklists yet. Add one to break this task into steps.</p>
          </div>
        ) : (
          lists.map((l) => {
            const current = items[l.id] || [];
            const done = current.filter((i) => i.state === "complete").length;
            return (
              <section className="checklist-section" key={l.id}>
                <header>
                  <strong>{l.name}</strong>
                  <Button
                    type="text"
                    danger
                    size="small"
                    loading={busy === l.id}
                    icon={<DeleteOutlined />}
                    onClick={() => removeList(l.id)}
                  />
                </header>
                <div className="progress-caption">
                  <span>
                    {done} of {current.length} completed
                  </span>
                  <span>
                    {current.length
                      ? Math.round((done / current.length) * 100)
                      : 0}
                    %
                  </span>
                </div>
                <Progress
                  percent={
                    current.length
                      ? Math.round((done / current.length) * 100)
                      : 0
                  }
                  showInfo={false}
                  size="small"
                />
                <div className="check-items">
                  {current.map((item) => (
                    <div className="check-item" key={item.id}>
                      <input
                        type="checkbox"
                        checked={item.state === "complete"}
                        onChange={(e) => toggle(l.id, item, e.target.checked)}
                      />
                      <span
                        className={item.state === "complete" ? "completed" : ""}
                      >
                        {item.name}
                      </span>
                      <button
                        onClick={() => removeItem(l.id, item.id)}
                        aria-label="Delete checklist item"
                      >
                        <DeleteOutlined />
                      </button>
                    </div>
                  ))}
                </div>
                {active === l.id ? (
                  <div className="add-check-item">
                    <Input
                      autoFocus
                      placeholder="Add an item"
                      value={itemName}
                      onChange={(e) => setItemName(e.target.value)}
                      onPressEnter={() => addItem(l.id)}
                    />
                    <Button
                      type="primary"
                      size="small"
                      loading={adding}
                      onClick={() => addItem(l.id)}
                    >
                      Add item
                    </Button>
                    <Button
                      size="small"
                      type="text"
                      icon={<CloseOutlined />}
                      onClick={() => {
                        setActive(null);
                        setItemName("");
                      }}
                    />
                  </div>
                ) : (
                  <button
                    className="add-item-link"
                    onClick={() => setActive(l.id)}
                  >
                    <PlusOutlined /> Add an item
                  </button>
                )}
              </section>
            );
          })
        )}
      </div>
    </Modal>
  );
}

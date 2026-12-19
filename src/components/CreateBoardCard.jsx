import { useState } from "react";
import { Modal, Input, message } from "antd";
import axios from "axios";

const colors = [
  { value: "blue", hex: "#2876a5" },
  { value: "green", hex: "#39856d" },
  { value: "orange", hex: "#c47b3d" },
  { value: "red", hex: "#b95c61" },
  { value: "purple", hex: "#7862a5" },
  { value: "pink", hex: "#b65f91" },
];
export default function CreateBoardCard({
  isModalOpen,
  setIsModalOpen,
  apitoken,
  apikey,
  onCreated,
}) {
  const [name, setName] = useState("");
  const [color, setColor] = useState("blue");
  const [loading, setLoading] = useState(false);
  const close = () => {
    if (!loading) {
      setIsModalOpen(false);
      setName("");
    }
  };
  const submit = async () => {
    if (!name.trim()) return message.warning("Enter a board name first.");
    setLoading(true);
    try {
      await axios.post("https://api.trello.com/1/boards", null, {
        params: {
          key: apikey,
          token: apitoken,
          name: name.trim(),
          prefs_background: color,
        },
      });
      message.success("Board created");
      setName("");
      setIsModalOpen(false);
      await onCreated?.();
    } catch (e) {
      message.error(
        e.response?.data?.message ||
          "Could not create board. Check your Trello connection.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <Modal
      title="Create a board"
      open={isModalOpen}
      onCancel={close}
      onOk={submit}
      okText="Create board"
      confirmLoading={loading}
      destroyOnClose
    >
      <div className="modal-form">
        <label>Board name</label>
        <Input
          size="large"
          autoFocus
          maxLength={80}
          placeholder="e.g. Product launch"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onPressEnter={submit}
        />
        <label>Choose a background</label>
        <div className="color-options">
          {colors.map((c) => (
            <button
              key={c.value}
              type="button"
              aria-label={`${c.value} background`}
              aria-pressed={color === c.value}
              className={color === c.value ? "selected" : ""}
              style={{ background: c.hex }}
              onClick={() => setColor(c.value)}
            />
          ))}
        </div>
      </div>
    </Modal>
  );
}

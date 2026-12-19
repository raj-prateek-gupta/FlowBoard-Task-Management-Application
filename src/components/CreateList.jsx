import { useState } from "react";
import { Input, Button } from "antd";
import { PlusOutlined, CloseOutlined } from "@ant-design/icons";
export default function CreateList({ createList }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = async () => {
    if (!name.trim()) return;
    setLoading(true);
    try {
      if (await createList(name.trim())) {
        setName("");
        setOpen(false);
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="create-list-wrap">
      {!open ? (
        <button className="add-list-button" onClick={() => setOpen(true)}>
          <PlusOutlined /> Add another list
        </button>
      ) : (
        <div className="create-list-panel">
          <Input
            autoFocus
            placeholder="Enter list title…"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onPressEnter={submit}
          />
          <div className="form-actions">
            <Button type="primary" loading={loading} onClick={submit}>
              Add list
            </Button>
            <Button
              type="text"
              icon={<CloseOutlined />}
              onClick={() => {
                setOpen(false);
                setName("");
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

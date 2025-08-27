import { useState, type ChangeEvent } from "react";

export default function Form() {
  const [title, setTitle] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Nhập nội dung"
        value={title}
        onChange={handleChange}
      />
      <h2>{title}</h2>
    </div>
  );
}

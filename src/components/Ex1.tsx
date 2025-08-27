import { useState } from "react";

export default function App() {
  const [name] = useState("Nguyễn Văn A");

  return (
    <div>
      <h2>Họ và tên: {name}</h2>
    </div>
  );
}

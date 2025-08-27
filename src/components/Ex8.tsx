import React, { useState } from "react";

export default function Checkbox() {
  const [hobbies, setHobbies] = useState<string[]>([]);

  const options = ["Đi chơi", "Code", "Bơi lội", "Nhảy dây"];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (hobbies.includes(value as never)) {
      setHobbies(hobbies.filter((hobby) => hobby !== value));
    } else {
      setHobbies([...hobbies, value]);
    }
  };

  return (
    <div>
      <p>Sở thích: [{hobbies.map((h) => `"${h}"`).join(", ")}]</p>

      {options.map((option, index) => (
        <div key={index}>
          <input
            type="checkbox"
            value={option}
            checked={hobbies.includes(option)}
            onChange={handleChange}
          />
          <label>{option}</label>
        </div>
      ))}
    </div>
  );
}

import React, { useState } from "react";

export default function Select() {
  const [city, setCity] = useState("");

  const cities = ["Hà Nội", "Hà Nam", "Ninh Bình", "Thanh Hóa", "Nghệ An"];

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(e.target.value);
  };

  return (
    <div>
      <label htmlFor="city">Thành phố: </label>
      <select id="city" value={city} onChange={handleChange}>
        <option value="">-- Chọn thành phố --</option>
        {cities.map((c, index) => (
          <option key={index} value={c}>
            {c}
          </option>
        ))}
      </select>

      {city && <h3>Thành phố: {city}</h3>}
    </div>
  );
}

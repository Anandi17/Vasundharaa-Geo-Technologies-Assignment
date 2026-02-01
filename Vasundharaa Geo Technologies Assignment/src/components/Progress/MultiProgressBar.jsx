import { useState } from "react";

export default function MultiProgressBar() {
  const [values, setValues] = useState([0, 0, 0]);

  const updateValue = (i, val) => {
    val = Math.max(0, Math.min(100, Number(val)));
    const newVals = [...values];
    newVals[i] = val;
    setValues(newVals);
  };

  const avg = values.reduce((a, b) => a + b, 0) / values.length;

  const color = avg < 40 ? "bg-red-500" : avg > 70 ? "bg-green-500" : "bg-yellow-500";

  return (
    <div className="p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-2">Progress Bars</h2>

      {values.map((v, i) => (
        <input key={i} type="number" value={v}
          onChange={e => updateValue(i, e.target.value)}
          className="border p-1 mr-2 mb-2 w-20" />
      ))}

      <div className="w-full bg-gray-200 h-4 rounded mb-2">
        <div className={`${color} h-4 rounded transition-all`} style={{ width: `${avg}%` }} />
      </div>

      {values.map((v, i) => (
        <div key={i} className="w-full bg-gray-200 h-2 mb-1">
          <div className="bg-blue-500 h-2" style={{ width: `${v}%` }} />
        </div>
      ))}
    </div>
  );
}

import "./Select.css";
export default function Select({ label="Filter", options=[], value="", onChange }){
  return (
    <label className="select" aria-label={label} title={label}>
      <span className="select__label">{label}</span>
      <select value={value} onChange={onChange}>
        {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
      <span className="select__arrow">▾</span>
    </label>
  );
}

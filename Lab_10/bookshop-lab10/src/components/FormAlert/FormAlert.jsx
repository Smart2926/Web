import "./FormAlert.css";

const FIELD_LABELS = {
  firstName: "First Name",
  lastName: "Last Name",
  email: "Email",
  phone: "Phone",
  address: "Address",
};

export default function FormAlert({ errors }) {
  if (!errors || Object.keys(errors).length === 0) return null;

  const messages = Object.entries(errors).map(([field, msg]) => {
    const label = FIELD_LABELS[field] || field;
    return "${label}: ${msg}";
  });

  return (
    <div className="formAlert" role="alert">
      <strong>Oh snap!</strong> Change a few things up and try submitting again.
      <ul>
        {messages.map((m, i) => (
          <li key={i}>{m}</li>
        ))}
      </ul>
    </div>
  );
}
export default function Loader({ text = "Loading..." }) {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <p>{text}</p>
    </div>
  );
}

export default function ErrorMessage({ message }) {
  return (
    <p style={{ color: "red", marginBottom: "15px" }}>
      {message}
    </p>
  );
}

import ReactMarkdown from "react-markdown";

export default function Message({ sender, text }) {
  return (
    <div className={`message ${sender}`}>
      <ReactMarkdown>{text}</ReactMarkdown>
    </div>
  );
}
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Logo() {
  const navigate = useNavigate();

  return (
    <img
      src={logo}
      alt="RozgarSetu Logo"
      onClick={() => navigate("/")}
      style={{
        height: "48px",
        cursor: "pointer"
      }}
    />
  );
}
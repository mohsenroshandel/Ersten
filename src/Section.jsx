import Asli from "./Asli";
import "./styles.css";

export default function Section(props) {
  return (
    <nav className="sectioncss">
      <ul className="usec">
        <li>{props.art1.id}</li>
        <li>{props.art1.name}</li>
        <li>{props.art1.username}</li>
        <li>{props.art1.email}</li>
      </ul>
    </nav>
  );
}

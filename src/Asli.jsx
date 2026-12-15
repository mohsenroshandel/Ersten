import { useEffect, useState } from "react";
import "./styles.css";
import axios from "axios";
import Section from "./Section";
import Spinner from "./Spinner";
import { Link, Route, Routes } from "react-router";
export default function Asli() {
  const [articles, setArticles] = useState([]);
  const [isloading, setIsloading] = useState(false);
  useEffect(() => {
    setIsloading(true);
    axios.get("https://jsonplaceholder.typicode.com/users").then((result) => {
      setArticles(result.data);
      setIsloading(false);
    });
  }, []);

  return (
    <nav className="aslicss">
      {isloading ? (
        <Spinner />
      ) : (
        articles.map((article) => (
          <Link key={article.id} to={`/user/${article.id}`}>
            <Section art1={article} />
          </Link>
        ))
      )}
    </nav>
  );
}

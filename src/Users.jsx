import { useParams } from "react-router";
import axios from "axios";
import "./styles.css";
import { useEffect, useState } from "react";
import Spinner from "./Spinner";
export default function Users() {
  const [article, setArticle] = useState({});
  const [isloading, setIsloading] = useState(false);
  const params = useParams();

  useEffect(() => {
    setIsloading(true);
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${params.id}`)
      .then((result) => {
        setArticle(result.data);
        setIsloading(false);
      })
      .catch((error) => {
        setIsloading(false);
      });
  }, []);
  return (
    <>
      {isloading ? (
        <Spinner />
      ) : (
        <ul className="userdetailcss">
          <li>User :{article.username}</li>
          <li>Name :{article.name}</li>
          <li>Email :{article.email}</li>
          <li>Phone :{article.phone}</li>
          <li>Website :{article.website}</li>
          <li>City :{article?.address?.city}</li>
        </ul>
      )}
    </>
  );
}

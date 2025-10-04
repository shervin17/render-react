import { useState, useEffect } from "react";

import "./App.css";
import axios from "axios";

interface Person {
  id: number;
  name: string;
}

function App() {
  const [person, setPerson] = useState<Person | null>(null);

  useEffect(() => {
    const getPerson = async () => {
      try {
        const res = await axios.get(
          "https://render-spring-app-latest.onrender.com/db-test"
        );
        if (res) {
          setPerson(res.data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    getPerson();
  }, []);

  return (
    <>
      <p>{person?.id}</p>
      <p>{person?.name}</p>
      <p>Testing React</p>
    </>
  );
}

export default App;

import React from "react";
import axios, { all } from "axios";
import { useEffect } from "react";
import { useState } from "react";
import Card from "./components/Card";

const App = () => {
  const [allUser, setAllUser] = useState([]);

  async function fetchData() {
    let response = await axios.get(
      "https://picsum.photos/v2/list?page=2&limit=10"
    );
    setAllUser(response.data);
    console.log(response.data);
  }

  useEffect(function () {
    fetchData();
  }, []);

  return (
    <div className="all-cards">
      {allUser.map(function (elem, idx) {
        return (
          <>
            <Card key={idx} elem={elem} />
          </>
        );
      })}
    </div>
  );
};

export default App;

import React from "react";

const Card = (props) => {
  return (
    <div className="card">
      <img src={props.elem.download_url} alt="" />
      <h2>{props.elem.author}</h2>
    </div>
  );
};

export default Card;

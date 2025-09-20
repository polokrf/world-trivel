import React from 'react';

const Visited = ({ v, handleRemove }) => {
  return (
    <div className="visited-div">
      <div className="im-div">
        <img
          className="img-div"
          src={v.flags.flags.png}
          alt={v.flags.flags.alt}
        />
      </div>
      <div className="name-div">
        <h4 className="names">Name : {v.name.common}</h4>
        <button onClick={() => handleRemove(v.cca3.cca3)} className="btn3">
          Delete
        </button>
      </div>
    </div>
  );
};

export default Visited;
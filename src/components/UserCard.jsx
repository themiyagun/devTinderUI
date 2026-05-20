import React from "react";

const UserCard = ({ user }) => {
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img src={user.photoUrl} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {user.firstName} {user.lastName}
        </h2>
        <div className="card-actions ">
          <h5>{user.about}</h5>
        </div>
        <div>Age :{user.age}</div>
        <h4>Skills :</h4>
        {user.skills.map((skill, index) => (
          <p key={index}> - {skill}</p>
        ))}
        <div className="flex justify-center">
          <button className="btn btn-primary">Interested</button>
          <button className="btn bg-red-400">Ignore</button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;

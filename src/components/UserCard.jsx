import React from "react";
import { removeUserFromFeed } from "../utils/feedSlice";
import { useDispatch } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";

const UserCard = ({ user }) => {
  const dispatch = useDispatch();

  const handleSendRequest = async (status, userId) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + userId,
        {},
        { withCredentials: true },
      );
      dispatch(removeUserFromFeed(userId));
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="card bg-base-100 w-96 h-96 shadow-sm">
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
          <button
            className="btn btn-primary"
            onClick={() => handleSendRequest("interested", user._id)}
          >
            Interested
          </button>
          <button
            className="btn bg-red-400"
            onClick={() => handleSendRequest("ignored", user._id)}
          >
            Ignore
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;

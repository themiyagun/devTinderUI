import React, { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";
import { useParams } from "react-router";
import axios from "axios";

const ViewProfile = () => {
  const { userId } = useParams();
  const [user, setUser] = useState("");
  // console.log(userId);

  const fetchUser = async () => {
    try {
      const res = await axios.get(
        BASE_URL + "/viewprofile/" + userId,
        {},
        { withCredentials: true },
      );

      setUser(res.data.data);
    } catch (error) {}
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (!user) return <h1>Loading...</h1>;
  console.log(user);
  return (
    <div>
      <h1>
        {user.firstName} {user.lastName}
      </h1>
      <p>Age: {user.age}</p>
      <p>Gender: {user.gender}</p>
      <p>About: {user.about}</p>
      <p>Description: {user.description}</p>
      <p>Preferences: {user.preferences}</p>
      <img src={user.photoUrl} alt="Profile" />
    </div>
  );
};

export default ViewProfile;

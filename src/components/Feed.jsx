import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";

const Feed = () => {
  const feeds = useSelector((store) => store.feed);
  const dispatch = useDispatch();

  const getFeed = async () => {
    if (feeds) return;
    try {
      const res = await axios.get(BASE_URL + "/feed", {
        withCredentials: true,
      });
      // console.log(res);
      dispatch(addFeed(res.data));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getFeed();
  }, []);

  if (!feeds) return;

  if (feeds.length <= 0) {
    return <div>No feeds available</div>;
  }

  return (
    feeds && (
      <div>
        {/* {feeds.map((user) => ( */}
        <div
          className="flex justify-center items-center min-h-screen "
          // key={user._id}
        >
          <UserCard user={feeds[0]} />
        </div>
        {/* ))} */}
      </div>
    )
  );
};

export default Feed;

import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connection);
  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      console.log(res.data);
      dispatch(addConnections(res?.data?.data));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (connections === 0) return <div>No Connections</div>;

  return (
    <div className=" ">
      <h1 className="text-center text-5xl font-bold mb-4">Connections</h1>
      {connections?.map((connection) => (
        <div key={connection._id} className=" flex  justify-center">
          <div className="flex border rounded-2xl m-2 w-1/2">
            <div>
              <img
                src={connection.photoUrl}
                alt=""
                className="w-25 h-25 rounded-full p-2 mr-8"
              />
            </div>{" "}
            <div>
              {connection.firstName} {connection.lastName}
              <div> {connection.age} Years Old</div>
              <div>{connection.about} </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Connections;

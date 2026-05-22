import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { addRequests, removeRequests } from "../utils/requestsSlice";

const Requests = () => {
  const dispatch = useDispatch();
  const requests = useSelector((store) => store.requests);

  const fetchRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests", {
        withCredentials: true,
      });

      console.log(res);

      dispatch(addRequests(res?.data?.data));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const reviewRequests = async (status, id) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/review/" + status + "/" + id,
        {},
        { withCredentials: true },
      );

      dispatch(removeRequests(id));
    } catch (error) {
      console.error(error);
    }
  };
  if (requests === 0) return <div>No requests</div>;

  return (
    <div className=" ">
      <h1 className="text-center text-5xl font-bold mb-4">requests</h1>
      {requests?.map((request) => (
        <div key={request._id} className=" flex  justify-center">
          <div className="flex items-center border  rounded-2xl m-2 w-1/2">
            <div>
              <img
                src={request.fromUserId.photoUrl}
                alt=""
                className="w-25 h-25 rounded-full p-2 mr-8"
              />
            </div>{" "}
            <div className="flex items-center justify-between w-full pr-4">
              <div>
                {request.fromUserId.firstName} {request.fromUserId.lastName}
                {request.fromUserId.age && (
                  <div> {request.fromUserId.age} Years Old</div>
                )}
                <div>{request.fromUserId.about} </div>
              </div>
              <div>
                <button
                  onClick={() => reviewRequests("accepted", request._id)}
                  className="btn btn-primary"
                >
                  Accept
                </button>
                <button
                  onClick={() => reviewRequests("rejected", request._id)}
                  className="btn btn-secondary"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Requests;

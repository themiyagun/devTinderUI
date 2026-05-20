import React, { useState } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  const [emailId, setEmailId] = useState(user.emailId);
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [age, setAge] = useState(user.age);
  const [about, setAbout] = useState(user.about);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [skills, setSkills] = useState(user.skills || []);
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);

  const dispatch = useDispatch();

  const handleSkillChange = (index, value) => {
    const updatedSkills = [...skills];
    updatedSkills[index] = value;
    setSkills(updatedSkills);
  };

  const handleUpdate = async () => {
    //clear erroes
    setError("");
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        { firstName, lastName, about, age, photoUrl, skills },
        { withCredentials: true },
      );

      console.log(res.data.data);

      dispatch(addUser(res?.data?.data));
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 2000);
    } catch (error) {
      console.error("Update failed:", error.response?.data || error.message);
      setError(error.response.data);
    }
  };

  return (
    <div className="">
      <div className="flex justify-center items-center min-h-screen gap-5">
        <div className="card bg-base-100 w-96 shadow-sm ">
          <div className="card-body">
            <h2 className="card-title justify-center">Edit Profile</h2>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">First Name</legend>
              <input
                type="text"
                className="input"
                placeholder="F Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <legend className="fieldset-legend">Last Name</legend>
              <input
                type="text"
                className="input"
                placeholder="L Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              <legend className="fieldset-legend">Age</legend>
              <input
                type="text"
                className="input"
                placeholder="User Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
              <legend className="fieldset-legend">About</legend>
              <input
                type="text"
                className="input"
                placeholder="User Age"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
              />
              <legend className="fieldset-legend">PhotoUrl</legend>
              <input
                type="text"
                className="input"
                placeholder="User Age"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
              />
              <legend className="fieldset-legend">Skills</legend>
              {skills.map((skill, index) => (
                <div key={index}>
                  <input
                    type="text"
                    className="input"
                    placeholder=""
                    value={skill}
                    onChange={(e) => handleSkillChange(index, e.target.value)}
                  />
                </div>
              ))}
            </fieldset>
            <p className=" text-red-400">{error}</p>
            <div className="card-actions justify-center">
              <button onClick={handleUpdate} className="btn btn-primary px-5">
                Update Profile
              </button>
            </div>
          </div>
        </div>
        <UserCard
          user={{ firstName, lastName, about, age, photoUrl, skills }}
        />
      </div>
      {/* toast */}
      {showToast && (
        <div className="toast toast-top toast-end">
          <div className="alert alert-success">
            <span>User Update successfully.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditProfile;

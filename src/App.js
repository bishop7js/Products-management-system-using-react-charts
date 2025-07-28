import React from "react";
import { useNavigate } from "react-router-dom";

const StepOneScreen = () => {
  const { navigate } = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault;
    console.log("hello world");
    navigate("/two");
  };

  const renderForm = () => {
    return (
      <form onSubmit={handleSubmit}>
        <div>
          <label>Full name :</label>
          <input name="fullName" type="name" />
        </div>
        <div>
          <label>Email :</label>
          <input name="email" type="email" />
        </div>
        <div>
          <label>Phone :</label>
          <input name="phone" type="number" />
        </div>
        <button type="submit">Next</button>
      </form>
    );
  };

  return (
    <div>
      <h2>Step 1 : Personal Info</h2>
      <div>{renderForm()}</div>
    </div>
  );
};

export default StepOneScreen;

import React from "react";
import propTypes from "prop-types";

function UserProfile(props) {
  return (
    <div className="card">
      <img
        src="https://plus.unsplash.com/premium_photo-1676496046182-356a6a0ed002?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGF5c2FnZXxlbnwwfHwwfHx8MA%3D%3D"
        class="card-img-top"
        alt="..."
      />
      <div className="card-body">
        <h5 className="card-title">{props.user}</h5>
        <p className="card-text">
          Some quick example text to build on the card title and make up the
          bulk of the card’s content.
        </p>
      </div>
    </div>
  );
}

UserProfile.propTypes = {
  user: propTypes.string,
};

export default UserProfile;

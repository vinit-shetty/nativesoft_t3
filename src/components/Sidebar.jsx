import React, { useState } from "react";
import "./Sidebar.css";

const Sidebar = () => {
  const [visible, setVisible] = useState(true);
  return (
    <>
      {visible ? (
        <aside id="sidebar">
          <div className="sidebar-profile">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Profile" className="profile-pic" />
            <h3>About Me</h3>
            <p>Hi! I'm <b>Vinit</b>, a passionate blogger sharing my adventures and stories from around the world. Join me as I explore new places and cultures!</p>
          </div>
          <div className="sidebar-section">
            <h4>Categories</h4>
            <ul className="categories">
              <li><a href="#">Travel</a></li>
              <li><a href="#">Photography</a></li>
              <li><a href="#">Lifestyle</a></li>
            </ul>
          </div>
          <button id="sidebar-toggle" onClick={() => setVisible(false)}>Hide Sidebar</button>
        </aside>
      ) : (
        <button id="show-sidebar-btn" className="show-sidebar-btn" onClick={() => setVisible(true)}>
          Show Sidebar
        </button>
      )}
    </>
  );
};

export default Sidebar;

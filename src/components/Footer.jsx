import React from 'react';

export default function Footer(props) {
  const { showModal, handleToggleModal, data, unreadNotifications } = props;

  return (
    <footer className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <div className="bgGradient"></div>
      <div>
        <h1>APOD PROJECT</h1>
        <h2>{data?.title}</h2>
      </div>
      
      <div className="flex items-center">
        {/* Bell Icon with unread notifications count */}
        <div className="relative mr-4">
          <i className="fa-solid fa-bell text-2xl"></i>
          {unreadNotifications > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full text-xs px-2 py-0.5">
              {unreadNotifications}
            </span>
          )}
        </div>
        
        {/* Info Button */}
        <button onClick={handleToggleModal}>
          <i className="fa-solid fa-circle-info text-2xl"></i>
        </button>
      </div>
    </footer>
  );
}

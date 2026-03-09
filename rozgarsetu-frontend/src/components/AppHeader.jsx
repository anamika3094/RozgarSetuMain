import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  HiOutlineBell,
  HiOutlineUserCircle,
  HiOutlineSpeakerWave,
  HiOutlineSpeakerXMark,
} from "react-icons/hi2";

import Logo from "./Logo";
import "./AppHeader.css";

export default function AppHeader({
  transparent = false,
  audioEnabled,
  setAudioEnabled,
}) {

  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showAudioTip, setShowAudioTip] = useState(false);

  /* AUDIO TOOLTIP AFTER LOAD */

  useEffect(() => {

    const timer = setTimeout(() => {

      setShowAudioTip(true);

      setTimeout(() => {
        setShowAudioTip(false);
      }, 5000);

    }, 2000);

    return () => clearTimeout(timer);

  }, []);


  /* TOGGLE AUDIO */

  const toggleAudio = () => {

    const newValue = !audioEnabled;

    setAudioEnabled(newValue);
    localStorage.setItem("audioEnabled", newValue);

  };


  const announcements = [
    "🚀 RozgarSetu launched successfully",
    "New workers available near you",
    "Voice search now supported",
    "More cities coming soon"
  ];


  return (
    <>
      <header className={`app-header ${transparent ? "transparent" : "solid"}`}>

        <div className="header-inner">

          {/* LOGO */}

          <div className="app-brand" onClick={() => navigate("/")}>
            <Logo />
            <span className="app-name">RozgarSetu</span>
          </div>


          {/* ICONS */}

          <div className="header-icons">

            {/* AUDIO */}

            <div className="audio-wrapper">

              <button className="icon-btn" onClick={toggleAudio}>
                {audioEnabled ?
                  <HiOutlineSpeakerWave size={22} color="#1f2937"/> :
                  <HiOutlineSpeakerXMark size={22}/>
                }
              </button>

              {showAudioTip && (
                <div className="audio-tip">
                  Voice assistance is off.
                  Click to enable.
                </div>
              )}

            </div>


            {/* NOTIFICATIONS */}

            <button
              className="icon-btn"
              onClick={() => setShowNotifications(true)}
            >
              <HiOutlineBell size={22}/>
            </button>


            {/* PROFILE */}

            <button
              className="icon-btn"
              onClick={() => setShowProfile(true)}
            >
              <HiOutlineUserCircle size={22}/>
            </button>

          </div>

        </div>
      </header>


      {/* NOTIFICATIONS MODAL */}

      {showNotifications && (
        <div
          className="modal-overlay"
          onClick={() => setShowNotifications(false)}
        >
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >

            <h3>Latest Updates</h3>

            {announcements.map((msg, i) => (
              <p key={i} className="announcement">
                {msg}
              </p>
            ))}

          </div>
        </div>
      )}



      {/* PROFILE MODAL */}

      {showProfile && (
        <div
          className="modal-overlay"
          onClick={() => setShowProfile(false)}
        >

          <div
            className="profile-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <h3>Join RozgarSetu</h3>

            <div className="profile-cards">

              <div
                className="profile-card"
                onClick={() => navigate("/worker-auth")}
              >
                👷 Join as Worker
                <p>Offer your services</p>
              </div>


              <div
                className="profile-card"
                onClick={() => navigate("/consumer/dashboard")}
              >
                🏠 Hire Workers
                <p>Find trusted workers</p>
              </div>

            </div>

          </div>

        </div>
      )}

    </>
  );
}
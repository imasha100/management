import React, { useState, useEffect, useRef } from "react";
import {
  FaSearch,
  FaPaperclip,
  FaPaperPlane,
  FaArrowLeft,
  FaFileAlt,
  FaImage,
  FaCamera,
  FaPlus, 
} from "react-icons/fa";

import LOGO from "../assets/logo.png"; 

const EmployeeMessages = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "Admin",
      time: "9:10 am",
      online: true,
      dp: null, 
      messages: [], 
    },
    {
      id: 2,
      name: "Sahan Lakshitha",
      time: "10:50 am",
      online: false,
      dp: null,
      messages: [],
    },
    {
      id: 3,
      name: "Heshani Sansala",
      time: "08:10 am",
      online: false,
      dp: null,
      messages: [],
    },
    {
      id: 4,
      name: "Tharindu Sampath",
      time: "9 Feb 2025",
      online: true,
      dp: null,
      messages: [],
    },
  ]);

  const [selectedChat, setSelectedChat] = useState(chats[0]);
  const [newMessage, setNewMessage] = useState("");
  const [showChatList, setShowChatList] = useState(true);
  const [showPinOptions, setShowPinOptions] = useState(false);
  const [showCamera, setShowCamera] = useState(false);

  // For new chat creation
  const [isCreatingNewChat, setIsCreatingNewChat] = useState(false);
  const [newChatName, setNewChatName] = useState("");
  const [newChatDpPreview, setNewChatDpPreview] = useState(null); 

  const videoRef = useRef();
  const canvasRef = useRef();
  const documentInputRef = useRef();
  const imageUploadRef = useRef(); 

  const pinOptionsRef = useRef(); 

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSend = (imageToSend = null) => {
    if (!newMessage.trim() && !imageToSend) return; 

    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12;
    const timeNow = `${hours}:${minutes} ${ampm}`;

    const dateNow = now.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const messageContent = imageToSend ? (
      <img src={imageToSend} alt="Sent" className="max-w-48 rounded" />
    ) : (
      newMessage
    );

    const updatedMessages = [
      ...(selectedChat.messages || []),
      { from: "me", text: messageContent, time: timeNow, date: dateNow },
    ];

    const updatedChat = {
      ...selectedChat,
      messages: updatedMessages,
      lastMessage: imageToSend ? "Photo" : newMessage, // Update last message
      time: timeNow,
    };

    setChats((prevChats) =>
      prevChats.map((chat) => (chat.id === updatedChat.id ? updatedChat : chat))
    );
    setSelectedChat(updatedChat);
    setNewMessage(""); 
  };

  const handleSelectChat = (chat) => {
    setSelectedChat(chat);
    setShowChatList(false);
    setSearchTerm("");
    setIsCreatingNewChat(false); // Close new chat form if open
    setNewChatDpPreview(null); // Clear new chat DP preview
  };

  const handleBack = () => {
    setShowChatList(true);
    setIsCreatingNewChat(false); 
    setNewChatDpPreview(null); 
  };

  const handleCreateNewChat = () => {
    if (!newChatName.trim()) return alert("Please enter a name");

    const existingChat = chats.find(
      (chat) => chat.name.toLowerCase() === newChatName.toLowerCase()
    );
    if (existingChat) {
      setSelectedChat(existingChat);
      setShowChatList(false);
      setIsCreatingNewChat(false);
      setNewChatName("");
      setNewChatDpPreview(null);
      return;
    }

    const newChat = {
      id: Date.now(),
      name: newChatName.trim(),
      lastMessage: "",
      time: "",
      messages: [],
      online: false,
      dp: newChatDpPreview, // Assign the selected DP
    };
    setChats((prev) => [newChat, ...prev]);
    setSelectedChat(newChat);
    setShowChatList(false);
    setIsCreatingNewChat(false);
    setNewChatName("");
    setNewChatDpPreview(null);
  };

  // Handler for uploading new chat DP or changing existing chat DP
  const handleImageUpload = (event, type) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result;
        if (type === "newChatDp") {
          setNewChatDpPreview(imageUrl); 
        } else if (type === "existingChatDp" && selectedChat) {
          // Update the DP for the currently selected chat
          setChats((prevChats) =>
            prevChats.map((chat) =>
              chat.id === selectedChat.id ? { ...chat, dp: imageUrl } : chat
            )
          );
          // Also update the selectedChat state directly for immediate UI refresh
          setSelectedChat((prevSelectedChat) => ({
            ...prevSelectedChat,
            dp: imageUrl,
          }));
        } else if (type === "messageImage") {
          
          handleSend(imageUrl);
        }
      };
      reader.readAsDataURL(file);
    }
    // Clear the input value so the same file can be selected again
    event.target.value = "";
  };

  const downloadICSFile = () => {
    const title = "Meeting with " + selectedChat.name;
    const description = "Discuss project status.";
    const location = "Office";
    // Get current date for ICS to be relevant
    const now = new Date();
    // Assuming the meeting is tomorrow at 1 PM and ends at 2 PM for demonstration
    const futureDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 13, 0, 0);
    const futureEndDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 14, 0, 0);

    const formatICSDate = (date) => {
      // Format to YYYYMMDDTHHMMSSZ for ICS
      return date.toISOString().replace(/[-:]|\.\d{3}/g, "") + "Z";
    };

    const startDate = formatICSDate(futureDate);
    const endDate = formatICSDate(futureEndDate);

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${title}
DESCRIPTION:${description}
LOCATION:${location}
DTSTART:${startDate}
DTEND:${endDate}
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "event.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url); 
  };

  const handlePinOptionClick = (option) => {
    switch (option) {
      case "Document":
        documentInputRef.current.click();
        break;
      case "Photos":
        imageUploadRef.current.dataset.uploadType = "messageImage"; 
        imageUploadRef.current.click();
        break;
      case "Camera":
        setShowCamera(true);
        break;
      default:
        break;
    }
    setShowPinOptions(false);
  };

  useEffect(() => {
    if (showCamera) {
      navigator.mediaDevices
        .getUserMedia({ video: true })
        .then((stream) => {
          videoRef.current.srcObject = stream;
        })
        .catch((err) => {
          console.error("Camera access denied", err);
          setShowCamera(false);
          alert("Camera access denied. Please allow camera permissions.");
        });
    }
    // Cleanup function to stop camera stream when component unmounts or showCamera becomes false
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, [showCamera]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        pinOptionsRef.current &&
        !pinOptionsRef.current.contains(event.target)
      ) {
        setShowPinOptions(false);
      }
    };

    if (showPinOptions) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showPinOptions]);

  return (
    <div
      className="flex flex-col md:flex-row font-sans relative"
      style={{ height: 640 }}
    >
      <input type="file" ref={documentInputRef} className="hidden" />
      {/* image upload input */}
      <input
        type="file"
        accept="image/*"
        ref={imageUploadRef}
        className="hidden"
        onChange={(e) => handleImageUpload(e, e.target.dataset.uploadType)}
      />

      <div
        className={`w-full md:w-1/3 border-r p-4 bg-white ${
          showChatList ? "block" : "hidden"
        } md:block overflow-y-auto max-h-full`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-serif font-extrabold">Chats</h2>
          <button
            onClick={() => {
              setIsCreatingNewChat(true);
              setShowChatList(true);
              setSelectedChat(null); 
            }}
            title="Start New Chat"
            className="text-white bg-blue-500 rounded-full p-1 hover:bg-blue-900 transition-colors flex items-center justify-center cursor-pointer"
            style={{ width: 38, height: 38 }}
          >
            <FaPlus size={20} />
          </button>
        </div>

        {isCreatingNewChat ? (
          <div className="mb-4">
            <div className="flex flex-col items-center mb-4">
              <div
                className="relative w-20 h-20 rounded-full border-2 border-gray-300 flex items-center justify-center cursor-pointer overflow-hidden mb-2"
                onClick={() => {
                  imageUploadRef.current.dataset.uploadType = "newChatDp"; 
                  imageUploadRef.current.click();
                }}
              >
                {newChatDpPreview ? (
                  <img
                    src={newChatDpPreview}
                    alt="New Chat DP Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FaPlus className="text-gray-400" size={24} />
                )}
              </div>
              <p className="text-sm text-gray-500">Add Display Picture</p>
            </div>
            <input
              type="text"
              placeholder="Enter name..."
              value={newChatName}
              onChange={(e) => setNewChatName(e.target.value)}
              className="w-full border border-gray-300 rounded py-2 px-3 mb-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCreateNewChat();
              }}
            />

            <div className="flex gap-2">
              <button
                onClick={handleCreateNewChat}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-900 cursor-pointer"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setIsCreatingNewChat(false);
                  setNewChatName("");
                  setNewChatDpPreview(null); 
                }}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-600 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="relative mb-6">
              <input
                type="text"
                placeholder="Search or start a new chat"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#111827] text-white rounded-full py-2 pl-10 pr-4 focus:outline-none"
              />
              <FaSearch className="absolute top-2.5 left-4 text-white opacity-70" />
            </div>

            <ul className="space-y-4 pr-2">
              {filteredChats.map((chat) => (
                <li
                  key={chat.id}
                  onClick={() => handleSelectChat(chat)}
                  className={`flex justify-between items-center p-2 rounded-md cursor-pointer hover:bg-gray-100 ${
                    selectedChat?.id === chat.id ? "bg-gray-200" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative inline-block w-8 h-8 rounded-full border-2 border-purple-600 overflow-hidden">
                      <img
                        src={
                          chat.dp || // Use chat.dp if available
                          (chat.name === "Admin"
                            ? LOGO
                            : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                chat.name
                              )}&background=random`)
                        }
                        alt={chat.name}
                        className="w-full h-full object-cover"
                      />
                      {chat.online && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                      )}
                    </div>
                    <div className="max-w-[150px]">
                      <p className="font-semibold text-sm truncate">
                        {chat.name}
                      </p>
                      <p className="text-xs text-gray-600 truncate">
                        {chat.lastMessage}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-right whitespace-nowrap">
                    <span className="text-[#C026D3] font-medium">
                      {chat.time}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div
        className={`w-full md:w-2/3 flex flex-col bg-gray-50 ${
          showChatList ? "hidden" : "flex"
        } md:flex overflow-hidden relative`}
      >
        {showCamera && (
          <div className="absolute inset-0 bg-black bg-opacity-70 z-50 flex flex-col items-center justify-center">
            <video
              ref={videoRef}
              autoPlay
              className="w-full max-w-md rounded shadow"
            />
            <div className="mt-4 flex gap-4">
              <button
                className="px-4 py-2 bg-green-500 text-white rounded cursor-pointer"
                onClick={() => {
                  const context = canvasRef.current.getContext("2d");
                  // Ensure canvas dimensions match video for better capture
                  canvasRef.current.width = videoRef.current.videoWidth;
                  canvasRef.current.height = videoRef.current.videoHeight;
                  context.drawImage(
                    videoRef.current,
                    0,
                    0,
                    canvasRef.current.width,
                    canvasRef.current.height
                  );
                  const imgData = canvasRef.current.toDataURL("image/png"); 
                  handleSend(imgData); 
                  setShowCamera(false);
                }}
              >
                Capture
              </button>
              <button
                className="px-4 py-2 bg-red-500 text-white rounded cursor-pointer"
                onClick={() => setShowCamera(false)}
              >
                Cancel
              </button>
            </div>
            <canvas ref={canvasRef} className="hidden" />{" "}
            
          </div>
        )}

        {selectedChat ? (
          <>
            <div className="flex items-center gap-3 p-4 border-b bg-[#111827] text-white flex-shrink-0">
              <button className="md:hidden text-white text-lg" onClick={handleBack}>
                <FaArrowLeft />
              </button>
              
              <button
                className="relative inline-block w-7 h-7 rounded-full border-2.5 border-purple-600 overflow-hidden cursor-pointer"
                onClick={() => {
                  imageUploadRef.current.dataset.uploadType = "existingChatDp"; 
                  imageUploadRef.current.click();
                }}
                title="Change Display Picture"
              >
                <img
                  src={
                    selectedChat.dp || // Use selectedChat.dp if available
                    (selectedChat.name === "Admin"
                      ? LOGO
                      : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          selectedChat.name
                        )}&background=random`)
                  }
                  alt={selectedChat.name}
                  className="w-full h-full object-cover"
                />
                {selectedChat.online && (
                  <span className="absolute bottom-0.5 -right-0 w-3 h-3 bg-green-500 border-2.5 border-white rounded-full" />
                )}
              </button>
              <div>
                <p className="font-semibold">{selectedChat.name}</p>
                <p className="text-xs text-green-400">
                  {selectedChat.online ? "Online" : "Offline"}
                </p>
              </div>
            </div>

            <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-full">
              {selectedChat.messages?.map((msg, i) => {
                const showDate =
                  i === 0 ||
                  (selectedChat.messages[i - 1] &&
                    selectedChat.messages[i - 1].date !== msg.date);

                return (
                  <div
                    key={i}
                    className={`flex ${
                      msg.from === "me" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div className="max-w-xs">
                      {showDate && (
                        <div className="text-center text-sm text-black mb-3 font-semibold">
                          {msg.date}
                        </div>
                      )}
                      <div
                        className={`p-3 rounded-lg text-sm shadow ${
                          msg.from === "me"
                            ? "bg-white text-gray-900"
                            : "bg-yellow-100 text-gray-800"
                        }`}
                      >
                        {msg.text} {/* Render text or image component */}
                      </div>
                      <div className="text-xs text-gray-400 mt-1 text-right">
                        {msg.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 border-t bg-white flex items-center gap-3 relative">
              <button
                className="text-blue-700 hover:bg-blue-100 rounded-full p-2"
                onClick={() => setShowPinOptions(!showPinOptions)}
              >
                <FaPaperclip size={20} />
              </button>
              {showPinOptions && (
                <div
                  ref={pinOptionsRef}
                  className="absolute bottom-14 left-4 bg-black shadow-lg rounded-lg overflow-hidden w-40 z-50"
                >
                  <button
                    className="w-full px-3 py-2 text-left hover:bg-gray-800 flex items-center gap-2 text-white"
                    onClick={() => handlePinOptionClick("Document")}
                  >
                    <span className="bg-blue-600 text-white p-1.5 rounded-full">
                      <FaFileAlt />
                    </span>
                    Document
                  </button>

                  <button
                    className="w-full px-3 py-2 text-left hover:bg-gray-800 flex items-center gap-2 text-white"
                    onClick={() => handlePinOptionClick("Photos")}
                  >
                    <span className="bg-green-600 text-white p-1.5 rounded-full">
                      <FaImage />
                    </span>
                    Photos
                  </button>

                  <button
                    className="w-full px-3 py-2 text-left hover:bg-gray-800 flex items-center gap-2 text-white"
                    onClick={() => handlePinOptionClick("Camera")}
                  >
                    <span className="bg-red-600 text-white p-1.5 rounded-full">
                      <FaCamera />
                    </span>
                    Camera
                  </button>
                </div>
              )}

              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message"
                className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSend();
                }}
              />
              <button
                className="bg-green-700 text-white rounded-full p-2 hover:bg-green-500"
                onClick={() => handleSend()} // Call handleSend without arguments for text messages
              >
                <FaPaperPlane />
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col justify-center items-center flex-1 text-center text-gray-400">
            <p>Select or start a chat</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeMessages;
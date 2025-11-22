import { io, Socket } from "socket.io-client";
import { useState, useEffect } from "react";
import { chatType, chatTypeI } from "../types/chat";

const useChatHook = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [clientMessage, setClientMessage] = useState<string[]>([]);
  const [chat, setChat] = useState<chatType>({ message: "", roomId: "" });
  const [isBroadcast, setIsBroadCast] = useState<boolean>(false);
  const [markEveryOne, setmarkEveryOne] = useState<boolean>(false);
  const [joinGroupConsent, setJoinGroupConsent] = useState<boolean>(false);
  const UNIQUE_GROUP_ID = process.env.REACT_APP_UNIQUE_GROUP_ID;
  console.log("UNIQUE_GROUP_ID---->", UNIQUE_GROUP_ID);

  const [roomId, setRoomId] = useState<string>("");
  useEffect(() => {
    const newWebSocket: Socket = io("http://localhost:5000");
    setSocket(newWebSocket);
    newWebSocket.on("connect", () => {
      console.log(`User successfully connected ${newWebSocket.id}`);
      if (newWebSocket.id) {
        setRoomId(newWebSocket.id);
      }
    });

    newWebSocket.on("connect_error", (err) => {
      console.error("Socket connection error:", err);
    });

    newWebSocket.on("recieveClientMsg", (msg) => {
      setClientMessage((prevMessages) => [...prevMessages, msg]);
    });

    return () => {
      newWebSocket.close();
    };
  }, []);

  useEffect(() => {
    if (!socket) return;
    socket.emit("newJoineNotification", `client ${socket.id} joined the chat.`);
    socket.on("newJoineWel", (msg) => {
      alert(msg);
    });
  }, [socket]);

  const handleSend = (e: any) => {
    e.preventDefault();
    if (socket && chat.message) {
      socket.emit("message", {
        ...chat,
        isBroadcast,
        markEveryOne,
        ...(joinGroupConsent && { groupId: UNIQUE_GROUP_ID }),
      });
      setChat((pre) => ({ ...pre, message: "" }));
    }
  };

  const handleJoinGroup = () => {
    if (!socket) return;
    const eventName = joinGroupConsent ? "leaveGroup" : "joinGroup";
    socket.emit(eventName, { groupId: UNIQUE_GROUP_ID });
    alert(
      joinGroupConsent
        ? "You have successully left the group!!!!"
        : "You have successully joined the group!!!!"
    );
    setJoinGroupConsent((pre) => !pre);
  };

  return {
    setChat,
    handleSend,
    chat,
    clientMessage,
    socket,
    roomId,
    setIsBroadCast,
    isBroadcast,
    setmarkEveryOne,
    markEveryOne,
    joinGroupConsent,
    setJoinGroupConsent,
    handleJoinGroup,
  };
};

export default useChatHook;

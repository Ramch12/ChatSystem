import useChatHook from "../Hooks/chat";

const Chat = () => {
  const {
    setChat,
    handleSend,
    chat,
    clientMessage,
    roomId,
    setIsBroadCast,
    isBroadcast,
    setmarkEveryOne,
    markEveryOne,
    joinGroupConsent,
    handleJoinGroup,
  } = useChatHook();
  const handleTextChange = (e) => {
    setChat((pre) => ({ ...pre, message: e.target.value }));
  };

  const handleRoomIdChange = (e) => {
    setChat((pre) => ({ ...pre, roomId: e.target.value }));
  };
  return (
    <>
      <h1 className="text-center text-3xl font-serif">Chat Section</h1>
      <div className="flex items-center justify-center h-full w-full rounded-md">
        <div className="h-full w-[40%] flex-col">
          <h3 className="text-center font-serif text-3xl">
            RoomId of the Chat :-{<p className="bg-[#fff8b3]">{roomId}</p>}
          </h3>
          <div className="mt-20">
            <form action="" onSubmit={handleSend}>
              <label htmlFor="chat-message">Enter Your Message</label>
              <br />
              <textarea
                id="chat-message"
                onChange={handleTextChange}
                value={chat?.message}
                className="border-2 border-solid bg-[#ccc] w-full outline-none transition duration-300 ease-in-out focus:border-blue-500 focus:shadow-md"
                rows="4"
                cols="50"
              />
              {!chat.message && (
                <p className="bg-red-600 font-black">
                  Please enter some message then try to send
                </p>
              )}
              <br />
              <label htmlFor="chat-roomId">Enter Your RoomId</label>
              <br />
              <input
                type="text"
                id="chat-roomId"
                className="border-2 border-solid bg-[#ccc] w-full h-12 outline-none transition duration-300 ease-in-out focus:border-blue-500 focus:shadow-md"
                onChange={handleRoomIdChange}
                value={chat.roomId}
              />
              <div className="flex justify-between items-center mt-4">
                <label htmlFor="broadCastCheck">
                  Mark this message as a broadcast message
                </label>
                <input
                  type="checkbox"
                  id="broadCastCheck"
                  className="border-2 border-solid bg-[#ccc] w-8 h-8 outline-none transition duration-300 ease-in-out focus:border-blue-500 focus:shadow-md"
                  onChange={() => {
                    setIsBroadCast((pre) => !pre);
                  }}
                  checked={isBroadcast}
                />
              </div>
              <div className="flex justify-between items-center mt-4">
                <label htmlFor="sendEveyrOneCheck">
                  Send this message to everyone.
                </label>
                <input
                  type="checkbox"
                  id="sendEveyrOneCheck"
                  className="border-2 border-solid bg-[#ccc] w-8 h-8 outline-none transition duration-300 ease-in-out focus:border-blue-500 focus:shadow-md"
                  onChange={() => {
                    setmarkEveryOne((pre) => !pre);
                  }}
                  checked={markEveryOne}
                />
              </div>
              <div className="flex justify-between items-center mt-4">
                <label htmlFor="joinGroup">Want to join a group</label>
                <input
                  type="checkbox"
                  id="joinGroup"
                  className="border-2 border-solid bg-[#ccc] w-8 h-8 outline-none transition duration-300 ease-in-out focus:border-blue-500 focus:shadow-md"
                  onChange={handleJoinGroup}
                  checked={joinGroupConsent}
                />
              </div>
              <div className="flex items-center justify-center">
                <button
                  type="submit"
                  className="p-2 bg-green-500 rounded-md font-semibold mt-10 mx-auto"
                >
                  SendMessage
                </button>
              </div>
            </form>
            <div className="w-full h-auto text-center">
              <p className="font-semibold text-3xl color black font-serif my-3">
                Recieved Chats
              </p>
              {clientMessage.map((chatItem) => {
                return (
                  <p className="bg-[#D3D3D3] my-2 border-1 border-black font-serif">
                    {chatItem}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Chat;

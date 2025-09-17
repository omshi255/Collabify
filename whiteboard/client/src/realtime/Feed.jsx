// import React, { useState, useEffect } from "react";
// import { io } from "socket.io-client";

// export default function Feed({ user = "guest" }) {
//   const [socket, setSocket] = useState(null);
//   const [events, setEvents] = useState([]); //hello //how are you //how are you doing
//   const [typing, setTyping] = useState(null);

//   useEffect(() => {
//     const s = io("http://localhost:3000/feed", { query: { user } });
//     setSocket(s);

//     s.on("activity", (e) => setEvents((prev) => [e, ...prev].slice(0, 50)));
//     s.on("presence:join", (e) =>
//       setEvents((prev) => [
//         { type: "presence.join", ...e, at: Date.now(), ...prev },
//       ])
//     );
//     s.on("presence:leave", (e) =>
//       setEvents((prev) => [
//         { type: "presence.leave", ...e, at: Date.now(), ...prev },
//       ])
//     );
//     s.on("typing", (e) => {
//       setTyping(e.user);
//       setTimeout(() => setTyping(null), 1000);
//     });

//     return () => s.disconnect();
//   }, [user]);

//   function sendActivity() {
//     socket?.emit("activity", {
//       type: "task.created",
//       refId: Date.now().toString(),
//       summary: `Sample event from ${user}`,
//     });
//   }

//   return (
//     <div>
//       <h3>LIVE FEED</h3>
//       <button onClick={sendActivity}>EMIT SAMPLE ACTIVITY</button>
//       <input
//         onChange={() => socket?.emit("typing", { context: "feed" })}
//         placeholder="type something inside this..."
//       />
//       {typing && <div>{typing} is typing...</div>}

//       <ul>
//         {events.map((e, i) => {
//           <li key={i}>
//             [{new Date(e.at).toLocaleTimeString()}] <code>{e.type}</code> -{" "}
//             {e.user || ""} {e.summary || ""}
//           </li>;
//         })}
//       </ul>
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import "./Feed.css"; // Import CSS

export default function Feed({ user = "guest" }) {
  const [socket, setSocket] = useState(null);
  const [events, setEvents] = useState([]);
  const [typing, setTyping] = useState(null);

  useEffect(() => {
    const s = io("http://localhost:3000/feed", { query: { user } });
    setSocket(s);

    s.on("activity", (e) =>
      setEvents((prev) => [
        { type: "activity", ...e, at: Date.now() },
        ...prev,
      ].slice(0, 50))
    );

    s.on("presence:join", (e) =>
      setEvents((prev) => [
        { type: "presence.join", ...e, at: Date.now() },
        ...prev,
      ])
    );

    s.on("presence:leave", (e) =>
      setEvents((prev) => [
        { type: "presence.leave", ...e, at: Date.now() },
        ...prev,
      ])
    );

    s.on("typing", (e) => {
      setTyping(e.user);
      setTimeout(() => setTyping(null), 1000);
    });

    return () => s.disconnect();
  }, [user]);

  function sendActivity() {
    socket?.emit("activity", {
      type: "task.created",
      refId: Date.now().toString(),
      summary: `Sample event from ${user}`,
    });
  }

  return (
    <div className="feed-main">
      <h3 className="feed-title">📡 Live Feed</h3>
      <div className="feed-actions">
        <button className="feed-btn" onClick={sendActivity}>
          Emit Sample Activity
        </button>
        <input
          className="feed-input"
          onChange={() => socket?.emit("typing", { context: "feed" })}
          placeholder="Type something here..."
        />
      </div>
      {typing && <div className="feed-typing">{typing} is typing...</div>}

      <ul className="feed-list">
        {events.map((e, i) => (
          <li key={i} className="feed-item">
            <span className="feed-time">
              [{new Date(e.at).toLocaleTimeString()}]
            </span>{" "}
            <span className={`feed-type ${e.type.replace(".", "-")}`}>
              {e.type}
            </span>{" "}
            — <b>{e.user || "System"}</b> {e.summary || ""}
          </li>
        ))}
      </ul>
    </div>
  );
}

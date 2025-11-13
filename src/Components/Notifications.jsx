export default function Notifications({ isOpen, setIsOpen }) {
  const notifications = [
    { id: 1, text: '📚 Book "Data Structures" is due tomorrow', read: false },
    { id: 2, text: "✅ Your exchange request was accepted", read: false },
    { id: 3, text: "🔔 Library will be closed on Sunday", read: false },
  ];

  const toggleRead = (id) => {
      console.log("Toggled read state for notification:", id);
  };

  return (
    <>
      {/* Notification Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-[75%] max-w-[600px] bg-[#333] shadow-2xl z-50 
        transition-transform duration-500 ease-in-out overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b text-white">
          <h2 className="text-lg font-bold">Notifications</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:text-[#5C71E6] text-3xl"
          >
            &times;
          </button>
        </div>

        <div id="notificationList" className="p-4 space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className="notification flex items-center gap-3 p-3 bg-gray-100 rounded-lg shadow-sm cursor-pointer hover:bg-gray-200 transition"
              onClick={() => toggleRead(n.id)}
            >
              <span className="status-dot w-3 h-3 rounded-full bg-red-500"></span>
              <span className="content font-bold text-sm">{n.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Background overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-30 z-40"
        ></div>
      )}
    </>
  );
}

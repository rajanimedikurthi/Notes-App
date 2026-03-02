import { useState } from "react";
import { Pencil, Trash } from "lucide-react";
import StatusBadge from "./StatusBadge";

const NoteCard = ({ note, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState(note.title);
  const [body, setBody] = useState(note.body);
  const [status, setStatus] = useState(note.status || "pending");

  const handleSubmit = (e) => {
    e.preventDefault();

    onEdit({
      note: {
        noteid: note.noteid,
        title,
        body,
        status,
      },
    });

    setIsEditing(false);
  };

  return (
    <>
      {/* Card */}
      <div className="relative bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 min-h-[180px]">
        {/* Top Right Icons */}
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 rounded-md hover:bg-blue-50 text-blue-600 transition"
            title="Edit"
          >
            <Pencil size={18} />
          </button>

          <button
            onClick={() => onDelete(note.noteid)}
            className="p-2 rounded-md hover:bg-red-50 text-red-600 transition"
            title="Delete"
          >
            <Trash size={18} />
          </button>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-800 pr-16">
          {note.title}
        </h3>

        {/* Category */}
        <p className="text-sm text-gray-500 mt-1">{note.category}</p>

        {/* Body */}
        <p className="text-gray-700 mt-3 text-sm leading-relaxed pb-8">
          {note.body}
        </p>

        {/* Status Bottom Right */}
        <div className="absolute bottom-4 right-4">
          <StatusBadge status={note.status || "pending"} />
        </div>
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-xl relative">
            <button
              onClick={() => setIsEditing(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>

            <h2 className="text-lg font-semibold mb-4">Edit Note</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows="4"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              />

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border rounded-lg px-4 py-2"
              >
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
              >
                Update Note
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default NoteCard;

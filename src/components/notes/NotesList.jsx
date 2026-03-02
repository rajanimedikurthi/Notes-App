import NoteCard from "./NoteCard";
import { useSelector } from "react-redux";

const NotesList = ({ onEdit, onDelete }) => {
  const { notes = [], loading, error } = useSelector((state) => state.notes);
  // Loading state
  if (loading) {
    return (
      <div className="text-center mt-6 text-gray-500">Loading notes...</div>
    );
  }
  // Error state
  if (error) {
    return <div className="text-center mt-6 text-red-500">{error}</div>;
  }
  // Empty state
  if (!notes || notes.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-500">
        <div className="text-5xl mb-4">
          <p className="text-sm text-gray-400">
            Create your first note to get started.
          </p>
        </div>
      </div>
    );
  }
  // Normal state
  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <NoteCard
          key={note.noteid}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default NotesList;

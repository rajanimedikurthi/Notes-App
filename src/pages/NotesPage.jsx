import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchNotes,
  createNote,
  deleteNote,
  updateNote,
} from "../features/notes/notesSlice";
import NoteList from "../components/notes/NotesList";
import AddNoteForm from "../components/notes/AddNoteForm";

const NotesPage = () => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const error = useSelector((state) => state.notes.error);
  const loading = useSelector((state) => state.notes.loading);
  useEffect(() => {
    dispatch(fetchNotes());
  }, [dispatch]);

  const handleCreateNote = async (note) => {
    await dispatch(createNote({ note }));
    setIsOpen(false); // Close the form after adding a note
  };
  const handleUpdateNote = async (note) => {
    await dispatch(updateNote({ note }));
  };
  const handleDeleteNote = async (id) => {
    await dispatch(deleteNote(id));
  };

  /*----------
  Modal for Adding/Editing Notes
  ----------*/
  const openEditModal = (note) => {
    setEditingNote(note);
    setIsOpen(true);
  };
  const closeModal = () => {
    setEditingNote(null);
    setIsOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-800">My Notes</h1>

        <button
          onClick={() => openEditModal({})}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md transition"
        >
          + New Note
        </button>
      </div>
      {/* Error State */}
      {error && (
        <div className="flex justify-center mt-10">
          <div className="bg-red-50 border border-red-200 text-red-600 p-6 rounded-lg shadow-md max-w-md w-full text-center">
            <p className="font-semibold text-lg">Failed to load notes</p>
            <p className="text-sm mt-2">{error}</p>

            <button
              onClick={() => dispatch(fetchNotes())}
              className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
            >
              Retry
            </button>
          </div>
        </div>
      )}
      {!loading && !error && (
        <NoteList onEdit={handleUpdateNote} onDelete={handleDeleteNote} />
      )}

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative animate-fadeIn">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>

            <h2 className="text-lg font-semibold mb-4">
              {editingNote?.noteid ? "Edit Note" : "Create Note"}
            </h2>

            <AddNoteForm
              onAdd={editingNote?.noteid ? handleUpdateNote : handleCreateNote}
              initialData={editingNote}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesPage;

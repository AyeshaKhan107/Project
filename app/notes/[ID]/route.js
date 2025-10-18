import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import Note from "@/models/Note";

// GET /api/notes/:id → fetch one note
export async function GET(req, { params }) {
  try {
    await connectDB();
    const { id } = params;

    const note = await Note.findById(id);

    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    return NextResponse.json(note);
  } catch (error) {
    console.error("Error fetching note:", error);
    return NextResponse.json({ error: "Failed to fetch note" }, { status: 500 });
  }
}

// DELETE /api/notes/:id → delete one note
export async function DELETE(req, { params }) {
  try {
    await connectDB();
    const { id } = params;

    const deletedNote = await Note.findByIdAndDelete(id);

    if (!deletedNote) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Note deleted successfully", note: deletedNote });
  } catch (error) {
    console.error("Error deleting note:", error);
    return NextResponse.json({ error: "Failed to delete note" }, { status: 500 });
  }
}

// PATCH /api/notes/:id → update one note
export async function PATCH(req, { params }) {
  try {
    await connectDB();
    const { id } = params;
    const data = await req.json();

    const updatedNote = await Note.findByIdAndUpdate(id, data, { new: true });

    if (!updatedNote) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Note updated successfully", note: updatedNote });
  } catch (error) {
    console.error("Error updating note:", error);
    return NextResponse.json({ error: "Failed to update note" }, { status: 500 });
  }
}

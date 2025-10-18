// import { NextResponse } from "next/server";
// import { connectDB } from "@/lib/mongoose";
// import Note from "@/models/Note";

// // DELETE /api/notes/:id
// export async function DELETE(
//   req: Request, 
//   { params }: { params: { id: string } }
// ) {
//   try {
//     await connectDB();

//     const { id } = params;

//     const deletedNote = await Note.findByIdAndDelete(id);

//     if (!deletedNote) {
//       return NextResponse.json({ error: "Note not found" }, { status: 404 });
//     }

//     return NextResponse.json({ message: "Note deleted successfully", note: deletedNote });
//   } catch (error) {
//     console.error("Error deleting note:", error);
//     return NextResponse.json({ error: "Failed to delete note" }, { status: 500 });
//   }
// }

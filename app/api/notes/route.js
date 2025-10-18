// import { NextResponse } from "next/server";
// import { connectDB } from "@/lib/mongoose";
// import Note from "@/models/Note";

// // POST route to create a new note
// export async function POST(request) {
//   try {
//     await connectDB(); // Connect to database

//     const data = await request.json(); // Get POST data
//     const newNote = await Note.create(data); // Create note in MongoDB

//     return NextResponse.json(newNote); // Send response
//   } catch (error) {
//     console.error("Error creating note:", error);
//     return NextResponse.json({ error: "Failed to create note" }, { status: 500 });
//   }
// }

// // GET route to fetch all notes
// export async function GET() {
//   try {
//     await connectDB();
//     const notes = await Note.find({});
//     return NextResponse.json(notes);
//   } catch (error) {
//     console.error("Error fetching notes:", error);
//     return NextResponse.json({ error: "Failed to fetch notes" }, { status: 500 });
//   }
// }

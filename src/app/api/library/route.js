
import {
  getLibrary,
  createLibraryGame,
  updateLibraryGame,
  deleteLibraryGame,
} from "@/controllers/libraryController";

export async function GET() {
  return getLibrary();
}

export async function POST(request) {
  return createLibraryGame(request);
}

export async function PUT(request) {
  return updateLibraryGame(request);
}

export async function DELETE(request) {
  return deleteLibraryGame(request);
}

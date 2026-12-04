
import {
  getWishlist,
  createWishlistGame,
  deleteWishlistGame,
} from "@/controllers/wishlistController";

export async function GET() {
  return getWishlist();
}

export async function POST(request) {
  return createWishlistGame(request);
}

export async function DELETE(request) {
  return deleteWishlistGame(request);
}

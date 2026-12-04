
import { registerUser } from "@/controllers/userController";

export async function POST(request) {
  return registerUser(request);
}

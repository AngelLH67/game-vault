
import { loginUser } from "@/controllers/userController";

export async function POST(request) {
  return loginUser(request);
}

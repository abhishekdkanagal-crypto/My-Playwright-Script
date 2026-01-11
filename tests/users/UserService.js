// tests/api/users/UserService.js
import { ApiClient } from "../../utils/ApiClient.js";
export class UserService extends ApiClient {
  constructor(request, token) {
    super(request, "https://dummyjson.com");
    this.token = token;
  }
  async getProfile() {
    return await this.get("/auth/me", {
      Authorization: `Bearer ${this.token}`
    });
  }
}
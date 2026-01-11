// tests/api/auth/AuthService.js
import { ApiClient } from "../../utils/ApiClient.js";
export class AuthService extends ApiClient {
  constructor(request) {
    super(request, "https://dummyjson.com"); // calling parent constructor
  }
  async login(username, password) {
    const response = await this.post("/auth/login", {
      username,
      password
    });
    const body = await response.json();
    this.token = body.accessToken; // store token inside the object
    return this.token;
  }
  getAuthHeader() {
    return {
      Authorization: `Bearer ${this.token}`
    };
  }
}
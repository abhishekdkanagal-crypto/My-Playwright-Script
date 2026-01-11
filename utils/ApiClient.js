// This class will handle GET, POST, PUT, DELETE
// It hides Playwright's request logic → encapsulation
// All services will extend or use this class
// utils/ApiClient.js
// utils/APIClient.js
export class ApiClient {
  constructor(request, baseUrl) {
    this.request = request;
    this.baseUrl = baseUrl;
  }
  async get(endpoint, headers = {}) {
    return await this.request.get(`${this.baseUrl}${endpoint}`, { headers });
  }
  async post(endpoint, data = {}, headers = {}) {
    return await this.request.post(`${this.baseUrl}${endpoint}`, {
      data,
      headers
    });
  }
  async put(endpoint, data = {}, headers = {}) {
    return await this.request.put(`${this.baseUrl}${endpoint}`, {
      data,
      headers
    });
  }
  async delete(endpoint, headers = {}) {
    return await this.request.delete(`${this.baseUrl}${endpoint}`, { headers });
  }
}
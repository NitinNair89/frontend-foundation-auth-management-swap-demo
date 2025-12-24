import { AuthClient } from "./auth.contract";

export class AuthService {
  constructor(private client: AuthClient) {}

  login() {
    return this.client.login();
  }

  logout() {
    return this.client.logout();
  }

  getSession() {
    return this.client.getSession();
  }
}

export interface AuthClient {
  login(): Promise<void>;
  logout(): Promise<void>;
  getSession(): {
    isAuthenticated: boolean;
    token?: string;
  };
}
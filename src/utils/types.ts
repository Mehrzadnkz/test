export type UserInfo = {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  phoneNumber: string;
  email: string;
  status: number;
  role: string;
  admin: number;
};

export type UserRole = "ghost" | "user" | "admin" | "moderator" | "owner";

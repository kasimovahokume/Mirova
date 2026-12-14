export type AuthMode = "login" | "register";

export interface AuthFieldError {
  field: "name" | "email" | "password";
  message: string;
}

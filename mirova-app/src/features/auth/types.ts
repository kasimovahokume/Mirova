export type AuthMode = "login" | "register";

export interface AuthFieldError {
  field: "name" | "email" | "password";
  message: string;
}

export interface LoginValues {
  email: string;
  password: string;
}

export interface RegisterValues {
  name: string;
  email: string;
  password: string;
}

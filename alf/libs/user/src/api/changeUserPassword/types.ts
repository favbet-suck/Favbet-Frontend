export type Body = {
  old_password: string;
  new_password: string;
  password_repeat: string;
};
export type ChangeUserPasswordArgs = {
  id: number;
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

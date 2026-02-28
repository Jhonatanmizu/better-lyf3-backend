export class CreateUserDto {
  email: string;
  password: string;

  constructor(email: string, password: string) {
    this.email = email;
    this.password = password;
  }

  validate(): boolean {
    return this.email.includes("@") && this.password.length >= 8;
  }
}

import type { Either } from "../../shared/either.js";
import type { EmailError } from "../../shared/errors/email.error.js";
import type { CreateUserDto } from "../dtos/create-user.dto.js";

export class CreateUserUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(input: CreateUserDto): Promise<Either<User, EmailError> {
    const user = await this.userRepository.create(input);
    return user;
}
}

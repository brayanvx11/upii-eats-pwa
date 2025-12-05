export class RegisterUseCase {
    constructor(authRepository) {
        this.authRepository = authRepository;
    }

    async execute(email, password, name, role) {
        return this.authRepository.register(email, password, name, role);
    }
}

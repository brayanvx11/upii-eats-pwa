export class LoginUseCase {
    constructor(authRepository) {
        this.authRepository = authRepository;
    }

    async execute(email, password) {
        return this.authRepository.login(email, password);
    }
}

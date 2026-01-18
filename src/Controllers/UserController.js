const UserRequestDTO = require("../DTOs/Inputs/RegisterUserDTO");
const UserResponseDTO = require("../DTOs/Outputs/UserResponseDTO");
const UserService = require("../Services/UserService");
const UserRepositoryImpl = require("../../Domain/Repositories/UserRepository");

const userRepository = new UserRepositoryImpl();
const userService = new UserService.registerUser(userRepository);

class UserController {
  async register(req, res) {
    try {
      const dto = new UserRequestDTO(req.body);

      const userEntity = await userService.execute(dto);

      const responseDTO = new UserResponseDTO(userEntity);

      res.status(201).json(responseDTO);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getUser(req, res) {
    try {
      const { id } = req.params;
      const userEntity = await userRepository.findById(id);

      if (!userEntity) {
        return res.status(404).json({ error: "User not found" });
      }

      const responseDTO = new UserResponseDTO(userEntity);
      res.json(responseDTO);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = UserController;

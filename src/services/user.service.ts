import { axiosInstance } from "@/lib/axios";
import type { User, CreateUserInput } from "@/types/user.types";

class UserService {
  private readonly endpoint = "/users";

  async getUsers(): Promise<User[]> {
    const { data } = await axiosInstance.get<User[]>(this.endpoint);
    return data;
  }

  async getUserById(id: number): Promise<User> {
    const { data } = await axiosInstance.get<User>(`${this.endpoint}/${id}`);
    return data;
  }

  async createUser(userData: CreateUserInput): Promise<User> {
    const { data } = await axiosInstance.post<User>(this.endpoint, userData);
    return data;
  }

  async updateUser(id: number, userData: Partial<User>): Promise<User> {
    const { data } = await axiosInstance.put<User>(
      `${this.endpoint}/${id}`,
      userData
    );
    return data;
  }

  async deleteUser(id: number): Promise<void> {
    await axiosInstance.delete(`${this.endpoint}/${id}`);
  }
}

export const userService = new UserService();

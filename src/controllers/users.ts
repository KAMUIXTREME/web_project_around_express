import fs from 'node:fs/promises';
import path from 'node:path';
import type { RequestHandler } from 'express';

interface User {
  _id: string;
  name: string;
  about: string;
  avatar: string;
}

const usersPath = path.join(import.meta.dirname, '../../data/users.json');

const readUsers = async (): Promise<User[]> => {
  const fileContent = await fs.readFile(usersPath, 'utf8');
  return JSON.parse(fileContent) as User[];
};

const getUsers: RequestHandler = async (req, res) => {
  try {
    const users = await readUsers();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Ha ocurrido un error en el servidor' });
  }
};

const getUserById: RequestHandler = async (req, res) => {
  try {
    const users = await readUsers();
    const user = users.find((item) => item._id === req.params.id);

    if (!user) {
      res.status(404).json({ message: 'ID de usuario no encontrado' });
      return;
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Ha ocurrido un error en el servidor' });
  }
};

export { getUsers, getUserById };

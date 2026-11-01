import express from 'express';
import type { ErrorRequestHandler, RequestHandler } from 'express';
import usersRouter from './routes/users.js';
import cardsRouter from './routes/cards.js';

const PORT = 3000;
const app = express();

app.use(express.json());

app.use('/users', usersRouter);
app.use('/cards', cardsRouter);

const sendNotFound: RequestHandler = (req, res) => {
  res.status(404).json({ message: 'Recurso solicitado no encontrado' });
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const handleServerError: ErrorRequestHandler = (error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: 'Ha ocurrido un error en el servidor' });
};

app.use(sendNotFound);
app.use(handleServerError);

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});

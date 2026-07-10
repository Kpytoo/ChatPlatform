import express, { type Express, type Request, type Response } from 'express';
import cors from "cors";


const app: Express = express();
const port: number = 3000;

app.use(cors({
    origin: ['http://localhost:5173']
}));

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
});

app.get('/message', (req: Request, res: Response) => {
    res.json({ message: "Hello from the backend!" });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});

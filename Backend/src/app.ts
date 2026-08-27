import express, { type Express, type Request, type Response } from 'express';
import cors from "cors";

const app: Express = express();
const port: number = 3000;

app.use(cors({
    origin: ['http://localhost:5173']
}));

app.get('/message', (req: Request, res: Response) => {
    res.json({ message: "Hello from the backend!" });
});

app.post('/signup', (req: Request, res: Response) => {
    const { email, password } = req.body;
    //TODO: To check if email is already used or not...
    res.send('Signup successful!');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
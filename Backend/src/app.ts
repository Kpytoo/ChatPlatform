import express, { type Express, type Request, type Response } from 'express'; 
import path from 'path/win32';

const app: Express = express();
const port: number = 3000;

app.get('/', (req: Request, res: Response) => {
    res.sendFile(path.resolve('../Frontend/index.html'));
});

// app.post('/', (req: Request, res: Response) => {
//     res.sendFile('../Frontend/index.html');
// });

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});

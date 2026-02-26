import express from 'express';
import cors from 'cors';
import dotenv from  'dotenv';
const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send({
        mensage: 'server ok'
    });
});
app.get('/backtest', (req, res) => {
    res.status(200).json({
        mensage: 'backtest ok'
    });
});
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
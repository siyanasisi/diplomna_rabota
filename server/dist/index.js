import express from 'express';
import authRouter from './routes/auth.js';
import adminRouter from './routes/admin.js';
import cors from 'cors';
const app = express();
app.use(cors());
app.use(express.json());
app.use('/auth', authRouter);
app.use('/admin', adminRouter);
app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
//# sourceMappingURL=index.js.map
import express, { urlencoded } from "express"
import dotenv from "dotenv"
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan"
import cookieParser from "cookie-parser";
import compression from "compression";
import { errorMiddleware } from "./middlewares/error.middleware";
import { authRouter } from "./routes/auth.routes";

dotenv.config();

const app = express();

app.use(cors(
    {
        origin:["http://localhost:3000"],
        credentials:true,
        methods:["GET","POST","PUT","DELETE"],
        allowedHeaders:["Content-Type","Authorization"]
    }

));

app.use(helmet());
app.use(morgan("combined"));
app.use(compression())
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use("/auth-user",authRouter)

app.use(errorMiddleware)
const port = process.env.PORT;

app.listen(port,()=>{
    console.log(`listening at http://localhost:${port}`)
})


import express, { Request, Response } from 'express';

import cors from 'cors';
import { MCPClientEngine } from './MCPClientEngine';

const app = express();
const PORT = 2212;

// Middleware
app.use(express.json());
app.use(cors())

// Routes

app.get('/', (req: Request, res: Response) => {
        
    const resp = "Hello MCP Server"
    res.send(resp);
});
app.post('/prompt',async (req:Request,res:Response)=>
    {
        const mcpClient = new MCPClientEngine() 
        const model = "filter_api_2"
        const ret = await mcpClient.prompt(model,"",req.body.prompt)
        res.send(ret)
    

    }
)


// Start server
app.listen(PORT, () => {
   
  console.log(`✅ Server running at http://localhost:${PORT}`);
});

import express, { Request, Response } from 'express';
const port = 4000 
const app=express()
app.use(express.json());
app.get("/",(req: Request, res: Response) => {

			const resp = "<button onclick='jsvascript:alert('hello')'>hello</button>"
			res.send(resp);
		});
app.get("/crm",(req: Request, res: Response) => {

			const resp = {name:"CRM",age:45}
			res.send(resp);
		});
		
// Start server
app.listen(port, () => {
		   
console.log(`✅ Server running at http://localhost:${port}`);
});
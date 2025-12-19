import * as fs from 'fs'
import express, { Request, Response } from 'express';
import cors from 'cors';
export class RouteGenerator
{
	configuration:{[key:string]:any}
	app=express()
	constructor(private port:number,private routeConfigPath:string){
		const data = fs.readFileSync(`./configuration/${this.routeConfigPath}`,"utf8")
		this.configuration = JSON.parse(data)
	}
	loadData(){
		const data = fs.readFileSync(`./configuration/${this.routeConfigPath}`,"utf8")
		this.configuration = JSON.parse(data)
	}
	generateSingleRoute(route:string){
		return this.app.post(`/${route}`,async (req:Request,res:Response)=>
		{
			const response = this.configuration[route].data
			res.send({response})
		})
	}
	generateRoutes(){
		const routes = Object.keys(this.configuration)
		return routes.map(route=>this.generateSingleRoute(route))


	}
	start(){
		this.app.use(express.json());
		this.app.use(cors())
		
		this.app.get("/",(req: Request, res: Response) => {

			const resp = "Hello API simulator Server"
			this.loadData()
			res.send(resp);
		});
		
		
		// Start server
		this.app.listen(this.port, () => {
		   
		  console.log(`✅ Server running at http://localhost:${this.port}`);
		});
		
	}
}
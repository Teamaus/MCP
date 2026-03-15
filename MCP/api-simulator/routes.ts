import * as fs from 'fs'
import express, { Request, Response } from 'express';
import cors from 'cors';
import { Factory, IRequestHandler } from './factory';

import { IEntity } from './simulator-services/EntityService';
import { RegistryService } from './simulator-services/registryService';
import { MCPClientEngine } from '../src/MCPClientEngine';
import session from 'express-session';


export class RouteGenerator
{
	configuration:{[key:string]:any}
	app=express()
	registry  = new RegistryService() 
	constructor(private name:string,private port:number,private routeConfigPath:string){
		this.app.use(express.json());
		this.app.use(cors())
		
		
		const data = fs.readFileSync(`./configuration/${this.routeConfigPath}`,"utf8")
		this.configuration = JSON.parse(data)
	}
	loadData(){
		const data = fs.readFileSync(`./configuration/${this.routeConfigPath}`,"utf8")
		this.configuration = JSON.parse(data)
	}
	generateSingleRoute(route:string,className:string){
		return this.app.post(`/${route}`,async (req:Request,res:Response)=>
		{

			const handler:IEntity = this.registry.createEntity(className)
			console.log("HANDLER:",handler,className)
			console.log("REGISTRY:",this.registry)
			console.log("REQ:",req.body,this.configuration[route])
			const response = handler.handle(req.body) 
			console.log("RESPONSE TYPE:",typeof response )
			res.send({response})
		})
	}
	async generateRoutes(){
		const routes = Object.keys(this.configuration)
		console.log("Config:",this.configuration)
		await this.registry.loadModule("/Users/avrahamzilberman/Development/model-context-protocol/MCP/api-simulator/shoham-plugins/apiService")
		console.log("Registry:",this.registry.registry)
		return routes.map(route=>this.generateSingleRoute(route,this.configuration[route].class))


	}
	start(){
		const model_name = "mortgage_intent_2"
		const mcpClient = new MCPClientEngine(`http://localhost:${this.port}`,model_name)
		mcpClient.configure_services()
		this.app.use(cors());
		this.app.use(
  			session({
    		secret: "my-secret",
    		resave: false,
    		saveUninitialized: false
  		})
);
		this.app.get("/",(req: Request, res: Response) => {
			console.log("In here")
			const resp = "Hello API simulator Server "+this.name
			this.loadData()
			res.send(resp);
		});
		this.app.post("/mcp",async (req:Request,res:Response)=>
		{
			console.log("Initial Params:",req.body.initialParams)
			console.log("Req:",req.session,req.sessionID,req.sessionStore)
			const resp = await mcpClient.api_prompt(model_name,req.body.prompt,req.body.env_contracts,req.body.initialParams)
			res.send(resp)
		})
		this.app.post("/mcp/continue",async (req:Request,res:Response)=>
		{
			console.log("CONTINUE",req.body)
			const current_api  = req.body.api_list.find((api:any)=>api.api_name==req.body.current)
			const index = req.body.api_list.indexOf(current_api)
			const apiCalls = req.body.api_list.slice(index)
			const resp = await mcpClient.api_continue(req.body.client_prompt,apiCalls,req.body.params)
			res.send(resp)
		})
		
		
		// Start server
		this.app.listen(this.port, () => {
		   
		  console.log(`✅ Server running at http://localhost:${this.port}`);
		});
		
	}
}
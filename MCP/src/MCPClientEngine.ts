import { ModelConfiguration, ModelMetaData } from "./contracts/model-meta-data";
import { MCPServerEngine } from "./MCPServerEngine";
import * as fs from 'fs'
import * as path from 'path'


export class MCPClientEngine{
	configuration:{[key:string]:any} = {}
	constructor(){
			const data = fs.readFileSync("./configuration/configuration.json","utf8")
			this.configuration = JSON.parse(data)

	}
	async configure(modelConfiguration:ModelConfiguration){
		const serverEngine = new MCPServerEngine()
		return await serverEngine.configure(modelConfiguration) 
	}
	async prompt(modelName:string,clientPrompt:string):Promise<any>{
		const serverEngine  =  new MCPServerEngine()
		const filteredApi = await serverEngine.prompt(clientPrompt,modelName)
		const apiResponse = await serverEngine.run(filteredApi)
		return  await serverEngine.prompt(apiResponse,modelName)
	}
}
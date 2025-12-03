import { ModelConfiguration, ModelMetaData } from "./contracts/model-meta-data";
import { MCPServerEngine } from "./MCPServerEngine";

export class MCPClientEngine{
	serverEngine?: MCPServerEngine
	constructor(){

	}
	async init(modelMetaData:ModelMetaData,modelConfiguration:ModelConfiguration){
		this.serverEngine = new MCPServerEngine(modelMetaData,modelConfiguration)
		return await  this.serverEngine.init() 
	}
	async prompt(clientPrompt:string):Promise<any>{
		if (this.serverEngine)
		{
			const filteredApi = await this.serverEngine.prompt(clientPrompt)
			const apiResponse = await this.serverEngine.run(filteredApi)
			return  await this.serverEngine.prompt(apiResponse)
		}
		throw new Error("Server Engine not defined")

	}
}
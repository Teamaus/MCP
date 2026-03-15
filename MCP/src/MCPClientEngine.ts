import { ApiMetaData, ModelConfiguration, ModelMetaData } from "./contracts/model-meta-data";
import { MCPSystemPromptConfigurationService } from "./MCPConfigurationService";
import { MCPServerEngine } from "./MCPServerEngine";
import * as fs from 'fs'
import * as path from 'path'
const SYSTEM_PROMPTS_DIR = "___system_prompts"
export class MCPClientEngine{
	mcpServer = new MCPServerEngine() 
	configuration:{[key:string]:any} = {}
	systemConfigurationService = new MCPSystemPromptConfigurationService(`./${SYSTEM_PROMPTS_DIR}`)
	
	constructor(private host:string,private model_name:string){
			//const data = fs.readFileSync(`./${SYSTEM_PROMPTS_DIR}/configuration.json`,"utf8")
			const data = fs.readFileSync("/Users/avrahamzilberman/Development/model-context-protocol/MCP/___system_prompts/configuration.json","utf-8")
			this.configuration = JSON.parse(data)

	}
	configure_services(){
		this.mcpServer.configure_services(this.model_name,this.host)
		

	}
	async configure_model(modelName:string){
		const conf =  this.systemConfigurationService.buildConfiguration(modelName)
		

		await this.configure(conf as ModelConfiguration)
	}
	async configure(modelConfiguration:ModelConfiguration){
		const serverEngine = new MCPServerEngine()

		return  await serverEngine.configure(modelConfiguration) 
		
	}
	async api_continue(client_prompt:string,apiCalls:ApiMetaData[],initialParams:any):Promise<any>
	{
		const data_resp =  await this.mcpServer.continue_api(apiCalls,initialParams)
		return await this.final_response(client_prompt,data_resp)

	}
	async final_response(client_prompt:string,dataset_resp:any):Promise<any>
	{
		console.log("DATASET_RESP",dataset_resp)
		if (dataset_resp.type=="ask")
		{
			return {...dataset_resp,client_prompt}
		}
		const resp = await this.mcpServer.query_dataset("query_dataset_human",client_prompt,dataset_resp.resp)
		console.log("RESP:",resp)
		return {type:"answer",resp}	
	}
	async api_prompt(apiModelName:string,clientPrompt:string,env_contracts:{"ENV_CONTRACTS":any}
		,initialParams={CustomerID:"C0001"}):Promise<any>
	{

		const source_target = await this.mcpServer.getSourceTargetEntities(apiModelName,clientPrompt,env_contracts)
		if (source_target["no-answer"])
		{
			return source_target
		}
		const path = this.mcpServer.apiMapService.getPath(source_target.source,source_target.target)
		if (path.length==0)
		{
			return {"no-answer":true}
			
		}
		const dataset_resp = await this.mcpServer.run_api(path,initialParams)
		console.log("DATASET_RESP",dataset_resp)
		return await this.final_response(clientPrompt,dataset_resp)
		

	}
	async prompt(apiModelName:string,answerModelName:string,clientPrompt:string):Promise<any>{
		const serverEngine  =  new MCPServerEngine()
		const filteredApi = await serverEngine.prompt(apiModelName,clientPrompt)
		const apiCalls = filteredApi.map((fapi:any)=>{return {...this.configuration["api"].find((api:any)=>fapi.name==api.name),params:fapi.params}})
		console.log("APICalls:",apiCalls[0])
		const apiResponse = await serverEngine.run_chain(apiCalls )
		console.log("API RESPONSE",apiResponse.length,typeof apiResponse[0])
		
		const responsePrompt = apiResponse.reduce((acc,resp)=>acc+JSON.parse(resp).response,"")
		
		const final_answer = await serverEngine.prompt("final_answer",`${clientPrompt} <response>${responsePrompt}</response>`)
		return final_answer
		
	}
	
}
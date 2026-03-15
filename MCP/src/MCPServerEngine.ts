
import  {Request, Response } from 'express';


import { ApiMetaData, ModelConfiguration, ModelMetaData } from './contracts/model-meta-data';
import { OllamaService } from './ollama-service';
import { HttpService } from './httpService';
import { ApiRunnerService } from './services/ApiRunner/ApiRunnerService';
import { ApiMapCallsService } from './services/ApiMapCallsMediator/ApiMapCallsService';
import { ApiMapService } from './services/ApiMap/ApiMapService';
import { ApiMapData } from './contracts/IApiMapData';
function parseLLMResponse(input:string)
{
	const normalText = input.replace("```json", "")
		   .replace("```", "")
		   .trim()
	const responseObj = JSON.parse(normalText)
	
	const obj = JSON.parse(responseObj.response)
	console.log("OBJ LOG:",obj)
	if (obj["no-answer"])
		return obj 
	console.log("HERE>>>:",obj,obj.target_entities,Object.keys(obj))
	if (!obj.target_entities)
	{
		console.log("NO TARGET ENTITIES")
		const no_answer = "אין תשובה"
		return {"no-answer":no_answer}
	}

	const rel_ent = [...obj.relation_entities]
	console.log("TARGET ENTITIES",typeof obj.target_entities.map)
	//const out = rel_ent.map((ent,index)=>index==0?[obj.source_entities[0],ent]:[rel_ent[index-1],ent])
	const target = obj.target_entities.map((ent:any)=>ent.name?ent.name:ent)
	const source = obj.source_entities.map((ent:any)=>ent.name?ent.name:ent)
	const source_target = {source,target}
	return source_target
}

export class MCPServerEngine{
	httpService = new HttpService()
	ollamaService = new OllamaService(this.httpService)  
	apiRunnerService = new ApiRunnerService() 
	apiMapService = new ApiMapService() 
	async query_dataset(modelName:string,question:string,dataset:string){
		const input = `DATASET:${JSON.stringify(dataset)}\nQUESTION:${JSON.stringify(question)}`
		const llmResp = await this.ollamaService.generate( input,modelName)
		console.log("LLM RESP:",llmResp)
		
		return llmResp
	}
	async getSourceTargetEntities(modelName:string,clientPrompt:string,env_contracts:{"ENV_CONTRACTS":any}):Promise<any>
	{
		const input_2=`${clientPrompt}\n${JSON.stringify(env_contracts)}`
		const response = await this.ollamaService.generate( input_2,modelName)
		const source_target = parseLLMResponse(response)
		return source_target

	}
	configure_services(model_name:string,host:string)
	{
		this.apiMapService.configure(model_name)
		
		this.apiRunnerService.configure(model_name,host)
		

	}
	
	
	async configure(modelConfiguration:ModelConfiguration):Promise<any>
	{
		
		await this.ollamaService.create(modelConfiguration)
	}
	async prompt_params(model:string,api:ApiMetaData,response:any){
		const promptObj = {api,response}
		const resp = this.prompt(model,JSON.stringify(promptObj))
		return resp 
	}
	private missing_params(params:any):any{
		return Object.values(params).filter(v=>v=="__missing").length>0
	}
	async continue_api(apiCalls:ApiMetaData[],initial_params:any)
	{
		return await this.apiRunnerService.run(apiCalls,initial_params)
	}
	async run_api(api_path:ApiMapData[],initial_params:any):Promise<any>{
		const apiCalls = this.apiRunnerService.getApiCalls(this.apiRunnerService.apiCalls,api_path)
		return await this.continue_api(apiCalls,initial_params)
	}
	
	
	async run_chain(api_arr:ApiMetaData[]):Promise<any[]>
	{
		
		if (this.missing_params(api_arr[0])){
			return ["missing params"]
		}
		let api = api_arr[0] 
		console.log("api_arr",api_arr[0].url)
		const response = await this.httpService.post(api.url,api.params,{"Content-Type":"application/json"}) 
		const agg_response = [response] 
		for(var i=1;i<api_arr.length;i++){
			let params = api_arr[i].params
			if (this.missing_params(params))
			{
					//Here we will have a service .... 
					params = await this.prompt_params("next_api",api_arr[i],agg_response)
				if (this.missing_params(params))
				{
					return ["missng_params"]
				}
				

			}
			console.log("api_arr",api_arr[i].url)
			const response = await this.httpService.post(api_arr[i].url,params,{"Content-Type":"application/json"})
			agg_response.push(response)
				
		}
		return agg_response
	}
	async run(api_arr:ApiMetaData[]):Promise<any>{
		let result:{response:any[]} = {response:[]} 

		const promisses = api_arr.map(api=>this.httpService.post(api.url,api.params,{"Content-Type":"application/json"}))
		const responses = await Promise.all(promisses)
		return {responses}
	}
	async prompt(modelName:string,clientPrompt:string)
	{
		const promptResponse =  await this.ollamaService.generate(clientPrompt,modelName)
		console.log("PROMPT RESPONSE:",promptResponse)
		const outer = JSON.parse(promptResponse)
		const text = outer.response      // "```json\n[ ... ]\n```"
		const normalText = text.replace("```json", "")
           .replace("```", "")
           .trim()
		console.log("NORMAL TEXT:",normalText)
		
		if (typeof normalText === 'string') {
				try
				{
  				const data = JSON.parse(normalText)
				
				return data
				}
				catch(e)
				{
					return normalText
				}
		}
		else
			return normalText

	}
	
}
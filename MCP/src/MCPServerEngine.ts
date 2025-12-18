
import  {Request, Response } from 'express';


import { ApiMetaData, ModelConfiguration, ModelMetaData } from './contracts/model-meta-data';
import { OllamaService } from './ollama-service';
import { HttpService } from './httpService';

export class MCPServerEngine{
	httpService = new HttpService()
	ollamaService = new OllamaService(this.httpService)  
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
  				const data = JSON.parse(normalText)
				return data
		}
		else
			return normalText

	}
	
}
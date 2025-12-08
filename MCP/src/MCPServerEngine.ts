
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
	async run(api_arr:ApiMetaData[]):Promise<any>{
		let result:{response:any[]} = {response:[]} 
		api_arr.forEach(async (api)=>
			{
				const ret = await this.httpService.post(api.url,api.params,{"Content-Type":"application/json"})	
				result.response.push(ret)
			}

		)
		return result
	}
	async prompt(modelName:string,clientPrompt:string)
	{
		const promptRespone =  await this.ollamaService.generate(clientPrompt,modelName)
		
		const outer = JSON.parse(promptRespone)
		const text = outer.response      // "```json\n[ ... ]\n```"
		const normalText = text.replace("```json", "")
           .replace("```", "")
           .trim()
		
		const data = JSON.parse(normalText) 
		return  data

	}
	
}
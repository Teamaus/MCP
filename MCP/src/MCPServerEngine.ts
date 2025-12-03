
import express, { Request, Response } from 'express';

import cors from 'cors';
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
	async run(api:ApiMetaData):Promise<any>{
		await this.httpService.post(api.url,api.params,{"Content-Type":"application/json"})
	}
	async prompt(modelName:string,clientPrompt:string)
	{
		return await this.ollamaService.generate(clientPrompt,modelName)
	}
	
}

import express, { Request, Response } from 'express';

import cors from 'cors';
import { ApiMetaData, ModelConfiguration, ModelMetaData } from './contracts/model-meta-data';
import { OllamaService } from './ollama-service';
import { HttpService } from './httpService';

export class MCPServerEngine{
	httpService = new HttpService()
	ollamaService = new OllamaService(this.httpService)  
	constructor(private modelMetaData:ModelMetaData,private modelConfiguration:ModelConfiguration)
	{
	}
	async init():Promise<any>
	{
		await this.ollamaService.create(this.modelConfiguration)
	}
	async run(api:ApiMetaData):Promise<any>{
		await this.httpService.post(api.url,api.params,{"Content-Type":"application/json"})
	}
	async prompt(clientPrompt:string)
	{
		return await this.ollamaService.generate(clientPrompt,this.modelMetaData.name)
	}
}
import { ModelConfiguration } from './contracts/model-meta-data'
import {HttpService} from './httpService'
import {ModelServerConfiguration} from './ollamaconfig'
export class OllamaService{
	modelServerConfiguration = new ModelServerConfiguration()
	constructor(private httpService:HttpService)
	{

	}

	async create(modelConfiguration:ModelConfiguration):Promise<any>
	{
		const url = this.modelServerConfiguration.configuration.base_url+"/create"
		return await this.httpService.post(url,modelConfiguration,{"content-type":"application/json"})
	}

	async generate(prompt:string,model:string):Promise<any>
	{
		const url = this.modelServerConfiguration.configuration.base_url+"/generate"
		return await this.httpService.post(url,{prompt,model}
				,{"content-type":"application/json"})
	}

	


}
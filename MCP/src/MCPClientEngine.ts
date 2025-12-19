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
		return  await serverEngine.configure(modelConfiguration) 
		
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
import { ModelConfiguration } from "./contracts/model-meta-data";
import { HttpService } from "./httpService";
import { MCPClientEngine } from "./MCPClientEngine";
import { OllamaService } from "./ollama-service";
import { ModelServerConfiguration } from "./ollamaconfig";

async function configure(model:string){
	const mcpClient = new MCPClientEngine() 
	const from = mcpClient.configuration.model[model].from
	const system = mcpClient.configuration.model[model].system
	const ret = await mcpClient.configure({model,from,system}) 
	return ret

}
async function prompt(model:string,prompt:string){
	const mcpClient = new MCPClientEngine() 
	const ret = await mcpClient.prompt(model,"",prompt)
	console.log("RET:",ret)
	return ret
}
/*
async function main():Promise<void>
{
	const mcpClient = new MCPClientEngine() 
	
	console.log(mcpClient.configuration)
	const model = "filter_api_2"
//	const from = mcpClient.configuration[model].from
//	const system = mcpClient.configuration[model].system
//	const ret = await mcpClient.configure({model,from,system}) 
	const ret = await mcpClient.prompt(model,"","לקוח 8888 לא מצליח להתחבר")
	console.log("RET IS:",ret)
	const ollamaService = new OllamaService(new HttpService())
	const prompt = "Hello"
	const model = "gemma3:27b"
	const ret = await ollamaService.generate(prompt,model)
	console.log("RET",ret)
}*/
prompt("filter_api_2","לקוח מספר זהות 022124523 שואל מה יתרת הסילוק שלו ")
//configure("final_answer")





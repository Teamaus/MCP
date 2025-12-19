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
//prompt("filter_api_2","לקוח מספר זהות 022124523 שואל למה התשלום החודש שלו מ 202512 גדל ביחס ל 202511 ")
//prompt("filter_api_2","לקוח מספר זהות 022124523 שואל מה היתרה לסילוק המשכנתא ")
prompt("filter_api_2","לקוח 022124523 שואל מה היה ההחזר שלו ב 202512")
//configure("final_answer")





//import { ModelConfiguration } from "./contracts/model-meta-data";
//import { HttpService } from "./httpService";
import { MCPClientEngine } from "./MCPClientEngine";
import { MCPServerEngine } from "./MCPServerEngine";
//import { OllamaService } from "./ollama-service";
//import { ModelServerConfiguration } from "./ollamaconfig";

async function configure(model:string){
	const mcpClient = new MCPClientEngine("","") 
	const from = mcpClient.configuration.model[model].from
	const system = mcpClient.configuration.model[model].system
	const ret = await mcpClient.configure({model,from,system}) 
	return ret

}
async function prompt(model:string,prompt:string){
	const mcpClient = new MCPClientEngine("","") 
	const ret = await mcpClient.prompt(model,"",prompt)
	console.log("RET:",ret)
	return ret
}
async function server_prompt(model:string,prompt:string){
	const mcp = new MCPServerEngine() 
	const ret = await mcp.prompt(model,prompt)
	console.log("RET:",ret)
	return ret
}
//prompt("filter_api_2","לקוח מספר זהות 022124523 שואל למה התשלום החודש שלו מ 202512 גדל ביחס ל 202511 ")
//prompt("filter_api_2","לקוח מספר זהות 022124523 שואל מה היתרה לסילוק המשכנתא ")
//prompt("filter_api_2","לקוח 022124523 שואל מה היה ההחזר שלו ב 202512")
//configure("mapping_parameter")
//const paramSchema = JSON.stringify({"MIS_TIK":"string"})
//const xml1 = "<TOTAL-SILUK-TIK_list><TOTAL-SILUK-TIK>3000</TOTAL-SILUK-TIK></TOTAL-SILUK-TIK_list>"
//const xml2 = "<mis_tik_tik_list><mis_tik_tik>486</mis_tik_tik><mis_tik_tik>732</mis_tik_tik></mis_tik_tik_list>"
//const p = "      לקוח מספר זהות :  שואל מה יתרת הסילוק בתיקי ההלוואה שלו  :  "
//prompt("mapping_parameter","לקוח מספר זהות 022124523 שואל למה התשלום החודש שלו מ 202512 גדל ביחס ל 202511 ")
//server_prompt("mapping_parameter",`FREE TEXT:${p}\nXML:<root> ${xml1}${xml2}</root>\nJSON Schema:${paramSchema}`)
//server_prompt("mapping_parameter",`FREE TEXT:${p}`)
configure("query_dataset")





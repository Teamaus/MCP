import { MCPClientEngine } from "./MCPClientEngine"
import * as fs from "fs"

async function configure(){
	const mcpClient = new MCPClientEngine("","") 
	
	const data = fs.readFileSync(`./___system_prompts/${process.argv[2]}.json`,"utf8")
	const obj:{from:string,model:string,system:string} = JSON.parse(data) 
	const model = process.argv[2]
	const from = obj.from
	const system = obj.system
	const ret = await mcpClient.configure({from,model,system}) 
	return ret

}
async function configure_model()
{
	const mcpClient = new MCPClientEngine("","") 
	const model = process.argv[2]
	const ret = await mcpClient.configure_model(model)
	console.log("RET:",ret)
	return ret 
	
}

configure_model() 
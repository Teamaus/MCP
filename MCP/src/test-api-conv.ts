import { sortByName } from "verdaccio/build/lib/utils"
import { ApiMapData } from "./contracts/IApiMapData"
import * as fs from "fs"
import { OllamaService } from "./ollama-service"
import { HttpService } from "./httpService"
import { connect } from "tls"
import { env } from "process"
import { ApiMapService } from "./services/ApiMap/ApiMapService"
import { ApiRunnerService } from "./services/ApiRunner/ApiRunnerService"
import { ApiMetaData } from "./contracts/model-meta-data"
import { MCPServerEngine } from "./MCPServerEngine"
import { MCPClientEngine } from "./MCPClientEngine"


const input = `json { "intent": "get_products", "source_entities": [ { "name": "Customer", "id": "1233" } ], "target_entities": [ { "name": "Product" } ], "relation_entities": [ { "relation": "Customers_Cases", "from": "Customer", "to": "Case" }, { "relation": "one-to-many", "from": "Case", "to": "Product", "pk": "Case_ID", "fk": "Case_ID" } ] } `
class Entities{
	constructor(private arr:string[])
	{

	}
	Equals(arr:string[]):boolean
	{
		const a = this.arr.sort()
		const b = arr.sort() 
		return a.every((item_a,i)=>item_a==b[i])
	}
}

const compEntity = (a:string[],b:string[])=>
	{
		
		return a.every((item_a,i)=>item_a==b[i])
	}

	
const httpService = new HttpService()
const ollamaService = new OllamaService(httpService)  
const apiMapService  = new ApiMapService()
//const apimap:ApiMapData[]  = apiMapService.configure("mortgage_intent_2")
const inputs = fs.readFileSync("/Users/avrahamzilberman/Development/model-context-protocol/MCP/___system_prompts/mortgage_intent_2/questions.txt","utf-8")
const qus = inputs.split(/\r?\n/)
console.log("QUS",qus[0],qus[1])


async function main()
{
//const input_2 = `{"intent": "get_products", "source_entities": [{"name": "Customer", "type": "entity", "properties": {"id": "4732567"}}], "taregt_entities": [{"name": "Product", "type": "entity"}], "relation_entities": []}`
	const qus_ = [ "מה הסכום הכולל של כל המשנים של לקוח C0001"]//qus//["האם העלאת הריבית משפיעה על החזרי הלקוח"]//["אילו תיקים מושפעים משילוב פריים + מדד?"]
	const model_name = "mortgage_intent_2"
	const host = "http://localhost:3003"
	const mcpClient = new MCPClientEngine(host,model_name)
	mcpClient.configure_services()	
	for (const input of qus_)
	{	
		const env_contracts2={"ENV_CONTRACTS":{source_entities:["Customer"]}}
		const resp = await mcpClient.api_prompt(model_name,input,env_contracts2)
		console.log("RESP:",resp)
	}
		
}

main()






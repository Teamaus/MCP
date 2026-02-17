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
	const serverEngine = new MCPServerEngine()
	const host = "http://localhost:3003"
	serverEngine.configure_services(model_name,host)
	const mcpClient = new MCPClientEngine(host,model_name)
	mcpClient.configure_services()	
	for (const input of qus_)
	{	
		const env_contracts2={"ENV_CONTRACTS":{source_entities:["Customer"]}}
		const resp = await mcpClient.api_prompt(model_name,input,env_contracts2)
		console.log("RESP:",resp)
		/*const env_contracts={"ENV_CONTRACTS":{source_entities:["Customer"]}}
		console.log("QUE:",input)
		
	
		const source_target = await serverEngine.getSourceTargetEntities("mortgage_intent_2",input,env_contracts)
	
		if (source_target["no-answer"])
		{
			continue
		}
		
		if (source_target.source.length==0) 
		{
			console.log("$$$$$$$$YUP")
			source_target.source=["Customer"]
		
		}
		const path = serverEngine.apiMapService.getPath(source_target.source,source_target.target)
		
		if (path.length==0)
		{
			console.log("===> No Path",)
			
		}
		else
		{
			console.log("===>>Path",path)
			const resp = await serverEngine.run_api(path,{CustomerID:"C0001"})
			console.log("RESP:",JSON.stringify(resp))
		
		}*/
		
		
	}
}

main()






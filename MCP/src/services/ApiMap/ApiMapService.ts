import * as fs from "fs"
import { ApiMapData } from "../../contracts/IApiMapData"
function parseLLMResponse(input:string)
{
	const normalText = input.replace("```json", "")
		   .replace("```", "")
		   .trim()
	const responseObj = JSON.parse(normalText)
	
	const obj = JSON.parse(responseObj.response)
	console.log("OBJ LOG:",obj)
	if (obj["no-answer"])
		return obj 
	console.log("HERE>>>:",obj,obj.target_entities,Object.keys(obj))
	if (!obj.target_entities)
	{
		console.log("NO TARGET ENTITIES")
		const no_answer = "אין תשובה"
		return {"no-answer":no_answer}
	}

	const rel_ent = [...obj.relation_entities]
	console.log("TARGET ENTITIES",typeof obj.target_entities.map)
	//const out = rel_ent.map((ent,index)=>index==0?[obj.source_entities[0],ent]:[rel_ent[index-1],ent])
	const target = obj.target_entities.map((ent:any)=>ent.name?ent.name:ent)
	const source = obj.source_entities.map((ent:any)=>ent.name?ent.name:ent)
	const source_target = {source,target}
	return source_target
}

const compEntity = (a:string[],b:string[])=>
	{
		
		return a.every((item_a,i)=>item_a==b[i])
	}

	
function getApiMap(modelName:string):ApiMapData[] {
	const raw_data =fs.readFileSync(`/Users/avrahamzilberman/Development/model-context-protocol/MCP/___system_prompts/${modelName}/apimap.json`,"utf-8")
	
	return JSON.parse(raw_data)
}
function Visited(from:string[],to:string[],visitedEdges:any[]):boolean
{
	 return visitedEdges.filter(edge=>compEntity(from,edge[0])&&compEntity(to,edge[1])).length>0
}
function getPath(sourceEntities:string[],targetEntities:string[],apimap:ApiMapData[],visitedEdges:any[]=[],depth=0):ApiMapData[]
{
	console.log("getPath",sourceEntities,targetEntities,depth)
	
	const sourceApi  = apimap.filter(api=>compEntity(api.from,sourceEntities))
	console.log("SOURCE API",sourceApi,visitedEdges)
	
	for (const api of sourceApi)
	{
		console.log("Current API :",api.from,api.to)
		if (!Visited(api.from,api.to,visitedEdges))
		{
			visitedEdges = [...visitedEdges,[api.from,api.to]]
			console.log("Visited :",visitedEdges)
			if (compEntity(api.to,targetEntities))
			{
				console.log("API Found",api)
				return [api]
			}
			else
			{
				console.log("API Recursive",api)
				const path = getPath(api.to,targetEntities,apimap,visitedEdges,++depth)
				console.log("Path Recursice:",path)
				if (path.length!=0)
					return [api,...path]
			}
		}
	}
	return [] 
	
}

export class ApiMapService {
	apiMap :ApiMapData[] = [] 
	configure(modelName:string):ApiMapData[]{
		const path = `/Users/avrahamzilberman/Development/model-context-protocol/MCP/___system_prompts/${modelName}/apimap.json`
		const raw_data =fs.readFileSync(path,"utf-8")
		this.apiMap = JSON.parse(raw_data)
		return this.apiMap
	}
	getPath(sourceEntities:string[],targetEntities:string[]):ApiMapData[]
	{
		const last = this.apiMap.find(apimap=>compEntity(apimap.from,targetEntities)
										&&compEntity(apimap.to,targetEntities))		
		const path:ApiMapData[] = getPath(sourceEntities,targetEntities,this.apiMap)
		let retval = path
		if (last)
		{
			retval = [...path,last]
		}
		return retval 
			
		
	
	}
	


}
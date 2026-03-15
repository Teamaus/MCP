import { isObject, isObjectOrArray } from "verdaccio/build/lib/utils";
import { ApiMetaData, COMPOSITE_ENTITY_FIELD, ENTITY_FIELD, ENTITY_PARAMS_SCHEMA } from "../../contracts/model-meta-data";
import { HttpService } from "../../httpService";
import * as fs from 'fs'
import { ApiMapData } from "../../contracts/IApiMapData";
export function entity_match(e1:ENTITY_FIELD|COMPOSITE_ENTITY_FIELD,e2:ENTITY_FIELD|COMPOSITE_ENTITY_FIELD):boolean{
	if (e1.type == "entity_field" && e2.type=="entity_field")
		return e1.entity==e2.entity && e1.field==e2.field
	if (e1.type == "composite_entity_field" && e2.type=="composite_entity_field")
	{
		return e1.entity_fields.every(ea=>e2.entity_fields.find(eb=>entity_match(ea,eb)))
	}
	return false 
}

export function map_in_out_parameters(out_schema:ENTITY_PARAMS_SCHEMA,next_in_schema:ENTITY_PARAMS_SCHEMA):any
{
	let  retval:any = {}
	for (const key1 of Object.keys(next_in_schema)){
		for (const key2 of Object.keys(out_schema))
		{
			if (entity_match(next_in_schema[key1],out_schema[key2]))
			{
				retval = {...retval,[key1]:key2}
			}
		}
	}
	return retval 
}
export function getObject(keys:string[] ,resp:any):any[]
{
	let retval:any[] = []
	const resp_keys = Object.keys(resp)
	if (!Array.isArray(resp))
	{
		if (keys.every(key=>resp_keys.includes(key)))
		{
			retval = [...retval, Object.fromEntries(resp_keys.filter(key=>{console.log("KEY IN KEYS",key,keys);return keys.includes(key)}).map(key=>[key,resp[key]]))]
		}
		else
		{
			console.log("RESPKEYS:",resp_keys)
			console.log("RESP:",resp, typeof resp)

			for(const key of resp_keys)
			{
				console.log("I31",key,resp)
				retval = [...retval,...getObject(keys,resp[key])]
			}
		}
	}
	else
	{
		
		retval = [...retval,...searhInresp(keys,resp)]
	}
	return retval 
}
export function getValue(key:string,obj:any):any
{
	if (Array.isArray(obj))
	{
		return obj.reduce((acc,o)=>[...acc,...getValue(key,o)],[])
	}
	console.log("getValue KEY:",key)
	if (!obj || !isObject(obj))
	{
		return undefined
	}
	else
	if (obj[key])
	{
		return obj[key]
	}
	else
	{
		console.log("OBJ IS:",obj)
		for (const k of Object.keys(obj))
		{
			console.log("K",k)
			const retval = getValue(key,obj[k])
			if (retval)
				return retval 
		}
	}

}
export function searhInresp(map_params:any ,response:any):any[]
{
	
	let  retval:any[] = [] 
	console.log("RESPONSE:",response,isObject(response) )
	/*if (!isObject(response)&&!Array.isArray(response))
	{
		console.log("I0")
		return retval
	}*/
	const keys = Object.keys(map_params)
	if (Array.isArray(response))
	{
		for (const resp of response)
		{
			const resp_keys = Object.keys(resp)
			if (keys.every(key=>resp_keys.includes(map_params[key])))
			{
				
				retval =  getObject(keys,resp)
			}
			else
			{
				console.log("I2")
				retval = [...retval,searhInresp(keys,resp)]
			}
		}
	}
	else
	{
		console.log("I3",typeof response)
		const obj = getObject(keys,response )
		retval = obj
			
	}
	
	return retval 
}
function create_field(rawField:any):ENTITY_FIELD| COMPOSITE_ENTITY_FIELD
{
	const fnIsArray = (isArray:boolean|undefined)=>isArray?isArray:false
	if ((rawField["entity_fields"]))
	{
		return {entity_fields:rawField["entity_fields"],type:"composite_entity_field",isArray:fnIsArray(rawField.isArray)}
	}
	else
	{
		
		return {...rawField,type:"entity_field",isArray:fnIsArray(rawField.isArray)}
	}
}
function create_schema(rawSchema:any):ENTITY_PARAMS_SCHEMA{
	const keys = Object.keys(rawSchema)
	const retval:ENTITY_PARAMS_SCHEMA  =  {}
	for (const key of keys)
	{
		
		retval[key] = create_field(rawSchema[key])
	}
	return retval 
	

}
export function createApiMetaData(api:any):ApiMetaData
{
	return {api_name:api.api_name,url:api.url,in_schema:create_schema(api.in_schema),out_schema:create_schema(api.out_schema),"ask":api.ask?api.ask:[],"manual":api.manual}
}
export class ApiRunnerService{
	httpService = new HttpService() 
	apiCalls:ApiMetaData[]=[] 
	getApiMetaData(apiRaw:any[]):ApiMetaData[]
	{
		const retval = apiRaw.map(api=>createApiMetaData(api))
		return retval
	}
	async execute(api:ApiMetaData,param:any ):Promise<any>{
		console.log("URL:",api.url)
		const resp = await this.httpService.post(api.url,param,{"content-type":"application/json"})
		return JSON.parse(resp)

	}

	extract_next_params(out_api:ApiMetaData,next_in_api:ApiMetaData,response:any):any[]
	{
		const map_params = map_in_out_parameters(out_api.out_schema,next_in_api.in_schema)
		const retval:any = {}
		console.log("MAP_PARAMS:",map_params)
		console.log("RSPONSE...:",response, typeof response )
		for (const key of Object.keys(map_params).filter(k=>k!="isArray"))
		{
			
			retval[key] = {value:getValue(map_params[key],response),isArray:out_api.out_schema[map_params[key]].isArray?out_api.out_schema[map_params[key]].isArray:false}
			console.log("KEY=>>>",key,out_api.out_schema)
			//retval[key]["isArray"] =out_api.out_schema[map_params[key]].isArray 

		}
		return  retval
		
	}

	configure(model_name:string,host:string):ApiMetaData[]
	{
			
			const path = `/Users/avrahamzilberman/Development/model-context-protocol/MCP/___system_prompts/${model_name}/apicalls.json`
			const raw:string =  fs.readFileSync(path,"utf-8")
			const runnerService = new ApiRunnerService() 
			const apis:ApiMetaData[] = this.getApiMetaData(JSON.parse(raw)).map(api=>{return {...api,url:host+api.url}})	
			this.apiCalls = apis 
			console.log("PATH:",path)
			console.log("RAW:",raw)
			console.log("APICALLS:",apis)
			return apis 
			
	}
	async continue(api_list:ApiMetaData[],initialParams:any)
	{
		const current =  api_list.find(api=>api.api_name==initialParams.current)
		if (current)
		{
			const ind = api_list.indexOf(current)
			const runApi = api_list.slice(ind) 
			return await this.run(runApi,initialParams)


		}
	}
	async run(api_list:ApiMetaData[],initialParams:any){
		const [first,...rest] = api_list 
		console.log("First API:",first)
		let  resp = await this.execute(first,initialParams)
		
		let out_api = first
		for (const api of rest)
		{
			console.log("API:",api)
			let  params :any = this.extract_next_params(out_api,api,resp)
			if(api["ask"].length>0)
			{
				//Here we pause to user .... user can continue with parameters 
				console.log("PAUSE...",api)
				const response = {"data":resp,"type":"ask",api_list,current:api.api_name,params}
				return response
			}
			
			const key = Object.keys(params)[0]
			if (params[key].isArray)
			{
			  const  resp1 = await Promise.all(params[key].value.map(async (pvalue:any)=>
			  {
		
				return await this.execute(api,{[key]:pvalue})
			 }))
			
			resp = resp1
		}
		else
		{
			
			const resp1 = await this.execute(api,{[key]:params[key].value})
		
			resp = resp1
		}
			out_api = api //Gives the prev api 
		}
		
		return {"type":"dataset","resp":resp}
	}
	getApiCalls(apicalls:ApiMetaData[],apiMapPath:ApiMapData[]):ApiMetaData[] 
		{
			let retval  :ApiMetaData[] = []
			for (const apimap of apiMapPath)
			{
				const apicall = apicalls.find(apicall=>apicall.api_name==apimap.api_name)
				if (apicall)
				{
					retval = [...retval,apicall] 
				}
				else
				{
					throw new Error(`Could not find api:${apimap.api_name} check configuration`)
				}
			}
			return retval 
		}
}
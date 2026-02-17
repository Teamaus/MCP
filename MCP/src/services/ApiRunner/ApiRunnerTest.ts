import { ApiMetaData, COMPOSITE_ENTITY_FIELD, ENTITY_PARAMS_SCHEMA } from "../../contracts/model-meta-data";
import { ApiRunnerService, entity_match, getValue, map_in_out_parameters, searhInresp } from "./ApiRunnerService";
import * as fs from 'fs'
const in_schema:ENTITY_PARAMS_SCHEMA={
	"CaseID":{entity:"Case",field:"CaseID"}

}
const out_schema:ENTITY_PARAMS_SCHEMA = 
{
	"Cases":{entity:"Case",field:"CaseID"}
}

const response = 
	{"Customer":{
		"Loans":
		{"Cases":["567","475","387"]}
	}}

async function main()
{
	const runnerService = new ApiRunnerService() 
	const apis:ApiMetaData[] = runnerService.configure("mortgage_intent2")
	console.log("APIS:",JSON.stringify(apis))
	const host = "http://127.0.0.1:3003"
	const apicalls = apis.map(api=>{return {...api,url:host+api.url}})
	
	const api_1= apicalls.find(api=>api.api_name=="listOf_Product")
	const api_2 = apicalls.find(api=>api.api_name=="get_Product")

	console.log("API is:",api_1,api_2)
	

	if (api_1 && api_2)
	{
		const apis = [api_1,api_2]
		const resp = await runnerService.run(apis,{"CaseID":'K1012'})
		console.log("RESP:",resp)


	}
}

main()



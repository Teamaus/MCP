import { ApiMapData } from "../../contracts/IApiMapData";
import { ApiMetaData } from "../../contracts/model-meta-data";
import { ApiMapService } from "../ApiMap/ApiMapService";
import { ApiRunnerService } from "../ApiRunner/ApiRunnerService";

export class ApiMapCallsService{
	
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
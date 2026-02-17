import { CanonicalService } from "./CanonicalService";
export type CONTENT_TYPE = "XML"|"JSON"
export class ParameterService
{
	constructor(private canonicalService:CanonicalService){

	}
	getTag(tagName:string, response:string):any[]{
		const regex = new RegExp(`<${tagName}\\b[^>]*>(.*?)<\\/${tagName}>`, "g");
		const result = [...response.matchAll(regex)].map(m=>m[1])
		return result 
	}
	searchTag(possibleTags:string[],response:string,contentType:CONTENT_TYPE="XML")//Assumes XML Response 
	{
		let retval = [] 
		for (const tag of possibleTags)
		{
			const result = this.getTag(tag,response)
			if (result.length>0)
			{
				retval = result
				break

			}
		}
		return retval 
	}
	async extractParams(params:{[key:string]:any},response:any):Promise<any>
	{
		const paramsTags = Object.keys(params).filter(key=>!params[key].const)
		const retval = {...params}
		for (const tag of paramsTags)
		{
			const canonical = params[tag]//this.canonicalService.canonical(tag)
			const possibleTags = this.canonicalService.tags(canonical)
			const result = this.searchTag(possibleTags,response)
			if (result.length==0)
			{
				retval[tag] = "__missing__"
			}
			else
				if (result.length==1)
				{
					retval[tag] = result[0]
				}
				else
				{
					retval[tag] = {"multi":result}
				}


		}
		return Promise.resolve(retval)
	}

	
}
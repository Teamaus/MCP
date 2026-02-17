import { ApiMetaData } from "./model-meta-data";

export interface IParamService{
	nextParameters(api:ApiMetaData,resp:any):{[key:string]:any}
}
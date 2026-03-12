export interface ApiMetaData{
	api_name:string, 
	ask:string[],
	manual:any,
	url:string, 
	in_schema:ENTITY_PARAMS_SCHEMA,
	out_schema:ENTITY_PARAMS_SCHEMA
}

export type ENTITY_FIELD = {entity:string,field:string,isArray?:boolean,type:"entity_field"}
export type COMPOSITE_ENTITY_FIELD = {entity_fields:ENTITY_FIELD[],isArray?:boolean,type:"composite_entity_field"}
export type ENTITY_PARAMS_SCHEMA = {[key:string]:ENTITY_FIELD | COMPOSITE_ENTITY_FIELD}

export interface ModelMetaData{
	name:string, 
	aiModel:string,
	api_collection:ApiMetaData[],
	initial_prompt:"string"

}
export interface ModelConfiguration{
	model:string,
	from:string, // ollama model. 
	system:string 
}

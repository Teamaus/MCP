export interface ApiMetaData{
	name:string, 
	description:string,
	url:string, 
	params:{[key:string]:any}
}
export interface ModelMetaData{
	name:string, 
	aiModel:string,
	api_collection:ApiMetaData[],
	initial_prompt:"string"

}
export interface ModelConfiguration{
	name:string,
	model:string,
	from:string,
	system:string 
}
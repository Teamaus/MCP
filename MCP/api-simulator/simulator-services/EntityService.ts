import 'reflect-metadata';
export const ENTITY_METADATA_KEY = Symbol("ENTITY")
export function ENTITY(entity: string,params?:any) {
	return function (target: Function) {
	  console.log("Define Meta Data",entity)
	  Reflect.defineMetadata(ENTITY_METADATA_KEY, {entity,params }, target);
	  
    
	};
  }
export interface IEntity
{
	
	Name:string 
	handle(id:string):any 
}
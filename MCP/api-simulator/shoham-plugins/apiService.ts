import * as fs from "fs"
import { ENTITY } from "../simulator-services/EntityService"



export interface IApiHandler
{
	handle(body:any):any 
}
class Store{
	data:any = {} 
	constructor(private path:string){
		const data = fs.readFileSync(path,"utf-8")
		this.data = JSON.parse(data)
	}
	getEntity(entity:string,id:string)
	{

		
		return this.data[entity].find((item:any)=>item[entity+"ID"]===id)
	}
}
export class BaseHandler implements IApiHandler
{
	store:any = new Store("/Users/avrahamzilberman/Development/model-context-protocol/MCP/api-simulator/configuration/storage.json") 
	constructor(private entity:string){
		
	}
	setEntity(entity:string)
	{
		this.entity = entity
	}
	handle(body: any) {
		console.log(body,body[Object.keys(body)[0]])
		return this.store.getEntity(this.entity,body[Object.keys(body)[0]])
	}

}
@ENTITY("Customer")
export class Customer extends BaseHandler
{
	constructor(){
		console.log("Creating Customer")
		super("Customer")
	}
}
@ENTITY("Case")
export class Case extends BaseHandler
{
	constructor(){
		super("Case")
	}
}
@ENTITY("Product")
export class Product extends BaseHandler
{
	constructor(){
		super("Product")
	}
}
@ENTITY("Insurance")
export class Insurance extends BaseHandler{
	constructor(){
		super("Insurance")
	}
}
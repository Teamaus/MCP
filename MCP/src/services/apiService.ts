import * as fs from "fs"
export interface IApiHandler
{
	handle(body:any):any 
}
class Store{
	data:any = {} 
	constructor(private path:string){
		const data = fs.readFileSync(path,"utf-8")
		this.data = JSON.parse(data)
		console.log("DATA",data)
	}
	getEntity(entity:string,id:string)
	{
		console.log("DATA",this.data)
		return this.data[entity].find((item:any)=>item[entity+"ID"]===id)
	}
}
export class BaseHandler implements IApiHandler
{
	store:any = new Store("/Users/avrahamzilberman/Development/model-context-protocol/MCP/api-simulator/configuration/storage.json") 
	constructor(private entity:string){
		
	}
	handle(body: any) {
		return this.store.getEntity(this.entity,body[this.entity+"ID"])
	}

}

export class Customer extends BaseHandler
{
	constructor(){
		super("Customer")
	}
}
export class Case extends BaseHandler
{
	constructor(){
		super("Case")
	}
}
export class Product extends BaseHandler
{
	constructor(){
		super("Product")
	}
}
import { IRouterHandler } from "express"

export interface IRequestHandler
{
	Handle(body:any):any
}
export class Factory
{
	handlers:{[key:string]:IRequestHandler } = {}
	getHandler(route:string):IRequestHandler
	{
		return this.handlers[route]
	}

}
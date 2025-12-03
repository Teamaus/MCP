import { IParentDataElement, IParentResultElement, IRootElement } from "../../contracts/IElement"
import {Node,Element,Cheerio,load} from 'cheerio'
import { TwElement } from "../../elements/TwElement"
import { attrib_name } from "../Utils/utils"
export type ATTR_CATEGORY= "trend" | "none"
export class RegistryService{
	items:{[selector:string]:{exported:any,params:any}}={}
	register(item:any,){
		this.items[item.selector]={exported:item.exported,params:item.params}

	}
	
	createElement(node:Element,parent:IParentDataElement | IParentResultElement, root:IRootElement,attr=false):TwElement|undefined{
			const selector = attr?attrib_name(node.name):node.name
			const item = this.items[selector]
			return item?new item.exported(node,parent,root):undefined
	}
	
	isProcess(selector:string,process:'pre'|'post')
	{

		const item = this.items[selector]
		return item?item.params.process == process:false
	}
	isPreProcess(selector:string){
		
		return this.isProcess(attrib_name(selector),'pre')
	}
	isPostProcess(selector:string){
		
		return this.isProcess(attrib_name(selector),'post')
	}
	category(selector:string):ATTR_CATEGORY{
		const item = this.items[selector]
		let retval:ATTR_CATEGORY = "none"
		if (item){
			if (item.params.category){
				retval = item.params.category
			}
		}
		return retval 
	}

	

	

	

	
}
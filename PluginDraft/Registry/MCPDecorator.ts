import 'reflect-metadata';


export const registry:{[key:string]:any}= {


}
export const registryService = new RegistryService()
export const inversion:{[key:string]:any} = {
  "low":"high",
  "high":"low",
  "up":"down",
  "down":"up"
  

  
}


export const MCP_METADATA_KEY = Symbol('mcp_plugin');
import 'reflect-metadata';
import { RegistryService } from './services/Registry/RegistryService';

export function MCP_Plugin(selector: string,params?:any) {
	return function (target: Function) {
	  
	  Reflect.defineMetadata(MCP_METADATA_KEY, {selector,params }, target);
    
	};
  }

  export function getMCPMetadata(target: Function): { selector: string } | undefined {
    
	  return Reflect.getMetadata(COD_METADATA_KEY, target);
	
  }





export async function loadModulesAndRetrieveMetadata(modulePaths: string[]) {
  for (const path of modulePaths) {

    try {
      // Dynamically import the module
      
      const module = await import(path);
      // Get the classes from the module
      for (const exportName in module) {
        
        const exported = module[exportName];
        
        // Check if the exported item is a class
        if (typeof exported === 'function') {
          
          const obj = Reflect.getMetadata(COD_METADATA_KEY, exported);
         
          if (obj)
          {
            const selector = obj.selector
            const params = obj.params
          
            registry[selector] = exported 

            registryService.register({selector,exported,params})
           
          }
        }
      }
    } catch (err) {
      console.error(`Error loading module ${path}:`, err);
    }
    
  }
}

  

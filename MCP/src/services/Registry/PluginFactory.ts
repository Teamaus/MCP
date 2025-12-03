import { MCP_METADATA_KEY, registryService } from "./MCPDecorator";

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
          
          const obj = Reflect.getMetadata(MCP_METADATA_KEY, exported);
         
          if (obj)
          {
            const selector = obj.selector
            const params = obj.params
          
           // registry[selector] = exported 

            registryService.register({selector,exported,params})
           
          }
        }
      }
    } catch (err) {
      console.error(`Error loading module ${path}:`, err);
    }
    
  }
}

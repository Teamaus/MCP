import { ENTITY_METADATA_KEY, IEntity } from "./EntityService";

export class RegistryService
{
	registry :{[key:string]:any} = {} 
	async loadModule(path:string)
	{
		try {
      // Dynamically import the module
      
      const module = await import(path);
      // Get the classes from the module
      for (const exportName in module) {
        console.log("Export Name:",exportName)
        const exported = module[exportName];
        
        // Check if the exported item is a class
        if (typeof exported === 'function') {
          
          const obj = Reflect.getMetadata(ENTITY_METADATA_KEY, exported);
          console.log("Exported obj:",obj)
          if (obj)
          {
            const name = obj.entity
            const params = obj.params
          
            this.registry[name] = exported 

            this.register(name,exported,params)
           
          }
        }
      }
    } catch (err) {
      console.error(`Error loading module ${path}:`, err);
    }
	}
	register(name:string,exported:any, params:any)
	{
		this.registry[name] = {element:exported,params} 
	}
	createEntity(entity:string):IEntity
	{
		const Name = "NONE"
		const retval = this.registry[entity]?new this.registry[entity].element:{Name}
		return retval 
	}

}
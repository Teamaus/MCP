import * as fs from "fs"
export type system_configuration = 
{
	"role" :"system"|"assistant"|"user",
	"content":string

}
export class MCPSystemPromptConfigurationService 
{
	filePath = "" 
	raw_configuration:{[key:string]:any}  = {}	
	_systemConfiguration:{[key:string]:any}  = {}	

	get model():string{
		return this.raw_configuration["model"]
	}
	get from():string{
		return this.raw_configuration["from"]
	}
	
	get system()
	{
		return this._systemConfiguration
	}
	constructor(private systemPromptPath:string){
		//const data = fs.readFileSync(filePath,"utf8")

		//this.raw_configuration = JSON.parse(data)
		
		
	}
	private readSystemPrompt(modelName:string)
	{
		return this.readSystemPromptPropFile(modelName,"system_prompt.json")
	}
	private readSystemPromptPropFile(modelName:string,fileName:string)
	{
		console.log("SYSTEM PROMPT PATH:",this.systemPromptPath)
		const data = fs.readFileSync(`${this.systemPromptPath}/${modelName}/${fileName}`,'utf-8')
		return JSON.parse(data)
	}
	public buildConfiguration(modelName:string):{[key:string]:any}
	{

		this.raw_configuration = this.readSystemPrompt(modelName)
		this.raw_configuration.model = modelName
		
		const keys  = Object.keys(this.raw_configuration.system)
		console.log("RAW CONFIG:",this.raw_configuration)
		for (const key of keys )
		{

			console.log("KEY:",key)
			if (this.raw_configuration.system[key]["file"] )
			{
				
				this._systemConfiguration[key] = this.readSystemPromptPropFile(modelName,this.raw_configuration.system[key]["file"])

			}
			else{
				this._systemConfiguration[key] = this.raw_configuration.system[key]
			}
		}
		return {...this.raw_configuration,"system":this._systemConfiguration}
	}
}
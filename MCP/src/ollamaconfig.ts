import * as fs from 'fs'
import * as path from 'path'

export const configuration = {
	base_url:"http://localhost:11434/api",
	model:"gemma3:27b"
}

export class ModelServerConfiguration{
	configuration:{base_url:string,model:string} = configuration
	constructor()
	{
		if (fs.existsSync("model-server-config.json"))
		{
			const buffer = fs.readFileSync("model-server-config.json","utf8")
			this.configuration = JSON.parse(buffer)
		}
	}	
}
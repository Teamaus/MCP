

import { RouteGenerator } from "./routes";
import * as fs from 'fs'
async function main()
{
	const data = fs.readFileSync(`./configuration/servers.json`,"utf8")
	const servers = JSON.parse(data) as any[]
	servers.forEach(async (server:{name:string,port:number,configuration:any}) => {
		const gen = new RouteGenerator(server.name,server.port,server.configuration)
		await gen.generateRoutes()
		gen.start()
		
	});
}
main() 





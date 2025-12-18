

import { RouteGenerator } from "./routes";
import * as fs from 'fs'
const data = fs.readFileSync(`./configuration/servers.json`,"utf8")
const servers = JSON.parse(data) as any[]
servers.forEach((server:{port:number,configuration:any}) => {
	const gen = new RouteGenerator(server.port,server.configuration)
	gen.generateRoutes()
	gen.start()
	
});





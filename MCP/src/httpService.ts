import * as http from "http";
import * as https from "https";

export class HttpService{
	async post(url:string,body:any,headers:Record<string,string>):Promise<string>
	{
		const data = JSON.stringify(body);
  const urlObj = new URL(url);
  const client = urlObj.protocol==="https:"?https:http

  let  options: http.RequestOptions = {
    hostname: urlObj.hostname,
    port: urlObj.port || 443,
    path: urlObj.pathname + urlObj.search,
    method: "POST",
    headers: {
      "Content-Length": Buffer.byteLength(data),
      ...headers,
    },
  };
  options = client==https?{...options,agent:new https.Agent({rejectUnauthorized:false})}:options
  console.log("POST:",options,data,urlObj.protocol )
  return await new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let response = "";

      res.on("data", (chunk) => (response += chunk));
      res.on("end", () => resolve(response));
    });

    req.on("error", reject);

    req.write(data);
    req.end();
  });
	}
}

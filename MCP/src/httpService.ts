import https from "https";

export class HttpService{
	async post(url:string,body:any,headers:Record<string,string>):Promise<string>
	{
		const data = JSON.stringify(body);
  const urlObj = new URL(url);

  const options: https.RequestOptions = {
    hostname: urlObj.hostname,
    port: urlObj.port || 443,
    path: urlObj.pathname + urlObj.search,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(data),
      ...headers,
    },
  };

  return await new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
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
// ---------- USE IT ----------
async function main() {
  const url = "https://jsonplaceholder.typicode.com/posts";
  const httpService = new HttpService()
  const response = await httpService.post(url, {
    title: "Hello",
    body: "World",
    userId: 999,
  },{"contnt-type":"application/json"});

  console.log("Server response:", response);
}

main();

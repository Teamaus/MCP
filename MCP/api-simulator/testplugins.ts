async function main(){
	const module = await import("../src/services/apiService")
	const req = new (module["Customer"])() 
	console.log(req.handle({"CustomerID":"C0005"}))
}
main()
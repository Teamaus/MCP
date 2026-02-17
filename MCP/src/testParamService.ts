import { CanonicalService, TagCanonicalTable } from "./CanonicalService";
import { ParameterService } from "./parameterService";

const canonical = new CanonicalService(TagCanonicalTable)
const paramService = new ParameterService(canonical)

const params = paramService.extractParams({"MIS_TIK":"case_number","id_number":"national_id","siluk":"total_payoff_amount"},"<mis_tik_tik>438</mis_tik_tik><mis_tik_tik>439</mis_tik_tik><zehutLakoachA>0221</zehutLakoachA>")
console.log("PARAMS:",params)

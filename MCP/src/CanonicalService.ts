import { CANONICAL, TAG_CANONICAL_TABLE, ICanonicalService, TAG } from "./contracts/ICanonicalService";

export const TagCanonicalTable:TAG_CANONICAL_TABLE = new Map<TAG,CANONICAL>(
[
	["mis_tik_tik","case_number"],
	["MIS_TIK","case_number"],
	["zehutLakoachA","national_id"],
	["id_number","national_id"],
	["TOTAL_SILUK","total_payoff_amount"]

] as [TAG, CANONICAL][]
)

function invertMapImmutable<K, V>(input: Map<K, V>): Map<V, K[]> {
  return Array.from(input.entries()).reduce(
    (acc, [key, value]) => {
      return new Map(acc).set(
        value,
        [...(acc.get(value) ?? []), key]
      );
    },
    new Map<V, K[]>()
  );
}

export class CanonicalService implements ICanonicalService{
	constructor(private tagsCanonical:TAG_CANONICAL_TABLE){}
	canonical(tag: TAG): CANONICAL {
		return this.tagsCanonical.get(tag)??"NONE"
	}
	tags(canonical: CANONICAL): TAG[] {
		return invertMapImmutable(this.tagsCanonical).get(canonical)??[]	
	}
	
}
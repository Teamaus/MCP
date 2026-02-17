export type CANONICAL = "national_id"|"case_number"|"NONE"
export type __missing__="__missing__"
export type TAG = string

//for each api metadata we define the canonical tag table ... 
//Every api should have its type so we can use key of ... 
//We create an api class with name, param type and response ... 
export type TAG_CANONICAL_TABLE = Map<TAG,CANONICAL>




export interface ICanonicalService{
	canonical(tag:TAG):CANONICAL
	tags(canonical:CANONICAL):TAG[]
}
function determineHabilitation(data){

if(data.intervention==="travaux_non_electriques"){
return "B0";
}

if(data.intervention==="manoeuvre"){
return "BE_M";
}

if(data.intervention==="mesurage"){
return "BE_ME";
}

if(data.intervention==="depannage"){
return "BR";
}

if(data.intervention==="consignation"){
return "BC";
}

if(
data.intervention==="travaux" &&
data.responsabilite==="executant"
){
return "B1V";
}

if(
data.intervention==="travaux" &&
data.responsabilite==="charge_travaux"
){
return "B2V";
}

return "BS";
}

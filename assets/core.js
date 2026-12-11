(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.DiarioYogaCore=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
var CAMPOS=["data", "duracao", "tipo", "onde", "pratica", "sensacao", "lembrar"], NUMEROS=["duracao"], MARCAS=[];
function texto(v){return String(v==null?"":v).trim();}
function numero(v){var n=Number(String(v==null?"":v).replace(",","."));return Number.isFinite(n)?n:NaN;}
function escapeHtml(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dataValida(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(texto(s)))return false;var p=texto(s).split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));return d.getUTCFullYear()===p[0]&&d.getUTCMonth()===p[1]-1&&d.getUTCDate()===p[2];}
function contarLinhas(v){return texto(v).split(/\r?\n/).map(function(l){return l.trim();}).filter(Boolean).length;}
function inicioSemana(dataISO){var p=texto(dataISO).split("-").map(Number);var d=new Date(Date.UTC(p[0],p[1]-1,p[2]));var dia=d.getUTCDay();d.setUTCDate(d.getUTCDate()-(dia===0?6:dia-1));return d.toISOString().slice(0,10);}
function somarDias(dataISO,n){var p=dataISO.split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function validar(r){var e=[];r=r||{};
 if(!dataValida(r.data))e.push("Informe uma data válida.");
 var d=numero(r.duracao);if(!Number.isFinite(d)||d<1||d>600)e.push("A duração deve ficar entre 1 e 600 minutos.");
 return e;}
function normalizar(r){var o={id:texto(r&&r.id)};CAMPOS.forEach(function(c){if(MARCAS.indexOf(c)>=0)o[c]=!!(r&&r[c]);else if(NUMEROS.indexOf(c)>=0)o[c]=texto(r&&r[c])===""?"":numero(r[c]);else o[c]=texto(r&&r[c]);});return o;}
function resumo(rs,ref){rs=rs||[];var ini=inicioSemana(ref),fim=somarDias(ini,6),sem=rs.filter(function(r){return r.data>=ini&&r.data<=fim;});return {total:rs.length,semana:sem.length,minutosSemana:sem.reduce(function(s,r){return s+(numero(r.duracao)||0);},0),minutosTotal:rs.reduce(function(s,r){return s+(numero(r.duracao)||0);},0)};}
function csvCampo(v){var s=typeof v==="boolean"?(v?"Sim":"Não"):String(v==null?"":v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function gerarCSV(rs){var colunas=["data", "duracao", "tipo", "onde", "pratica", "sensacao", "lembrar"],linhas=[["Data", "Duração em minutos", "Tipo anotado", "Onde e com quem", "Prática", "Como se sentiu", "Para lembrar"]];(rs||[]).forEach(function(r){linhas.push(colunas.map(function(c){return r[c];}));});return "\ufeff"+linhas.map(function(l){return l.map(csvCampo).join(";");}).join("\r\n");}
return {CAMPOS:CAMPOS,escapeHtml:escapeHtml,dataValida:dataValida,contarLinhas:contarLinhas,inicioSemana:inicioSemana,somarDias:somarDias,validar:validar,normalizar:normalizar,resumo:resumo,gerarCSV:gerarCSV};
});

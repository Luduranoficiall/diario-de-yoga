"use strict";
const assert=require("assert");const C=require("../assets/core.js");let n=0;
function t(nome,fn){fn();n++;console.log("ok "+n+" : "+nome);}
t("escape de HTML",()=>assert.strictEqual(C.escapeHtml('<img src=x onerror="a">'),"&lt;img src=x onerror=&quot;a&quot;&gt;"));
t("data real",()=>{assert.strictEqual(C.dataValida("2026-02-29"),false);assert.strictEqual(C.dataValida("2026-12-10"),true);assert.strictEqual(C.dataValida("10/12/2026"),false);});
t("segunda feira da semana",()=>{assert.strictEqual(C.inicioSemana("2026-12-13"),"2026-12-07");assert.strictEqual(C.inicioSemana("2026-12-07"),"2026-12-07");});
t("normaliza e apara texto",()=>{const r=C.normalizar({id:" 1 ",data:"  x  "});assert.strictEqual(r.id,"1");});
t("CSV seguro contra fórmula",()=>{const reg={};C.CAMPOS.forEach(c=>reg[c]="");reg[C.CAMPOS[0]]="=2+2";const csv=C.gerarCSV([reg]);assert.ok(csv.startsWith("\ufeff"));assert.ok(csv.includes("'=2+2"));});
t("CSV vazio só tem cabeçalho",()=>assert.strictEqual(C.gerarCSV([]).split("\r\n").length,1));
t("registro vazio não passa",()=>assert.ok(C.validar({}).length));

t("prática válida",()=>assert.deepStrictEqual(C.validar({data:"2026-12-10",duracao:"45"}),[]));
t("duração zero falha",()=>assert.ok(C.validar({data:"2026-12-10",duracao:"0"}).length));
t("duração absurda falha",()=>assert.ok(C.validar({data:"2026-12-10",duracao:"900"}).length));
t("resumo de minutos",()=>assert.deepStrictEqual(C.resumo([{data:"2026-12-10",duracao:45},{data:"2026-12-08",duracao:30},{data:"2026-11-01",duracao:60}],"2026-12-10"),{total:3,semana:2,minutosSemana:75,minutosTotal:135}));
console.log(n+"/"+n+" testes passaram.");

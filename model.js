// Classification by nearest synthetic examples. Distance in answer units.
function diagnosis(q,raw){
 const a=num(q.a), b=num(raw)
 if(!Number.isFinite(b)||!Number.isFinite(a)||!raw||!a)return ''
 let examples=[]
 function fit(x,msg){if(Number.isFinite(x)&&x!==a)examples.push([x,msg])}
 fit(-a,'Проверь знак. Модуль ответа совпадает с ключом, но знак противоположный.')
 if(q.n===10){
 fit(1-a,'Возможно, посчитана вероятность противоположного события. Проверь, какое событие требуется, и вычти полученную вероятность из единицы.')
 fit(a*100,'Похоже, вероятность записана в процентах. Для десятичной записи раздели число на 100.')
 }
 for(let k of [.01,.1,10,100])fit(a*k,'Результат отличается в '+Math.max(k,1/k)+' раз. Проверь положение запятой и единицы измерения.')
 fit(1/a,'Похоже, дробь перевёрнута. Проверь порядок деления.')
 for(let k of [-1,1])fit(a+k,'Расхождение на единицу. Пересчитай границы интервала и последний шаг.')
 if(Math.abs(a)>1 && Number.isInteger(a)){
 let s=String(Math.abs(a)).split('')
 for(let i=1;i<s.length;i++){let t=s.slice();[t[i-1],t[i]]=[t[i],t[i-1]];fit(Math.sign(a)*Number(t.join('')),'Проверь запись ответа. Две соседние цифры стоят в обратном порядке.')}
 }
 let [x,msg]=examples.sort((l,r)=>Math.abs(l[0]-b)-Math.abs(r[0]-b))[0]||[]
 return Math.abs(x-b)<.000001?msg:''
}
// Bayesian knowledge tracing. Fixed initial mastery, guess, slip and learning probabilities.
function trace(p,ok){
 let mastered=p*(ok?.9:.1), novice=(1-p)*(ok?.15:.85)
 let posterior=mastered/(mastered+novice)
 return posterior+(1-posterior)*.12
}

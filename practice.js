var now = new Date();

// task 1 
// console.log(now);

// task 2
// var thisYear = now.getFullYear();
// document.writeln(thisYear);

// task 3 
// var date = now.getDate();
// var month = now.getMonth();
// var year = now.getFullYear();
// var monthArr = ["jan","feb","mar","apr","may","june","july","aug","sep","oct","nov","dec"];
// var currentMonth = monthArr[month]; 
// document.writeln(`${date}-${currentMonth}-${year}`)

// // task 4 
// var daysArr = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];
// var dayNumber = now.getDay();
// var day = daysArr[dayNumber];
// document.writeln(day)

// task 5 
// var date = now.getDate();
// var year = now.getFullYear();
// var month = now.getMonth();
// var formatDate = `${date}/${month}/${year}`
// document.writeln(formatDate);

// task 6
// function dob(){
//  now.setDate(24);
//  now.setMonth(1);
//  now.setFullYear(2010);
//     var dobMonth = now.getMonth();
//     var dobYear = now.getFullYear();
//     var dobDate = now.getDate();
//     var dob = `${dobDate}/${dobMonth}/${dobYear}`;
// } 
// dob();

// task 7 
// now.setDate(19);
// var settedDate = now.getDate();
// document.writeln(settedDate)


// task 8 
// function age(a){
// var year = now.getFullYear();
// var age = year-a;
// document.writeln(age)
// }

// age(2010)

// task 9 
// function time(){
// var now = new Date();
//     var hour = now.getHours();
//     var min = now.getMinutes();
//     var sec = now.getSeconds();
//     document.getElementById("hour").innerText = hour
//     document.getElementById("min").innerText = min
//     document.getElementById("sec").innerText = sec
// }
// setInterval(time,1000)

// task 10
// function check(d1,d2){
// var fObj = new Date(d1);
// var d1Y = fObj.getFullYear();
// var d1M = fObj.getMonth();
// var d1D = fObj.getDate();

// var SObj = new Date(d2)
// var d2Y = SObj.getFullYear();
// var d2M = SObj.getMonth();
// var d2D = SObj.getDate();

// if(d1Y>d2Y){
//     // doosri date 
//     var finalDate = `${d2D} ${d2M} ${d2Y}`
// }
// else if(d2Y>d1Y){
//     // pehli date 
//     var finalDate = `${d1D} ${d1M} ${d1Y}`
// }
// else if(d1Y==d2Y){
//     if(d1M>d2M){
//         // doosri date 
//         var finalDate = `${d2D} ${d2M} ${d2Y}`
//     } 
//     else if(d2M>d1M){
//         // pehli date 
//         var finalDate = `${d1D} ${d1M} ${d1Y}`
//     } 
//     else if(d1M==d2M){
//         if(d1D>d2D){
//             // doosri DATE 
//             var finalDate = `${d2D} ${d2M} ${d2Y}`
//         }
//         else if(d2D>d1D){
//         // pehli date 
//         var finalDate = `${d1D} ${d1M} ${d1Y}`
//     } 

//     } 
// }

// document.writeln(`this date comes first <br>${finalDate}`)
// }

// function findDays(d1,d2){
// var d1Obj = new Date(d1);
// var d2Obj = new Date(d2);

// var milliDif = d2Obj - d1Obj;
// var days = milliDif/(1*24*60*60*1000);

// document.writeln(days)

// }
// findDays("4 nov 2025","6 nov 2025")

// function age(dob){
// var dobObj = new Date(dob);
// var currObj = new Date();
// var days = (currObj - dobObj)/(1*24*60*60*1000);
// var years = (currObj - dobObj)/(1*365*24*60*60*1000);
// var months = (currObj - dobObj)/(1*30*24*60*60*1000);
// document.writeln(`days:${days.toFixed(0)}<br>months:${months.toFixed(0)}<br>${years.toFixed(0)}`)
// }
// age("24 jan 2010")

// function timeDiff(t1,t2){
// // var t1Obj = new Date();
// var t1Hour = parseInt(t1.slice(t1.length-8,t1.length-6)) 
// var t1Min = parseInt(t1.slice(t1.length-5,t1.length-3))
// var t1Sec =  parseInt(t1.slice(t1.length-2,t1.length))

// // var t2Obj = new Date();
// var t2Hour = parseInt(t2.slice(t2.length-8,t2.length-6)) 
// var t2Min = parseInt(t2.slice(t2.length-5,t2.length-3))
// var t2Sec =  parseInt(t2.slice(t2.length-2,t2.length))

// var diffH = t2Hour-t1Hour;
// var diffM = t2Min-t1Min;
// var diffS = t2Sec-t1Sec;
// document.writeln(`new time is ${diffH}:${diffM}:${diffS}`)
// }

// timeDiff("13:56:34","18:59:34")
/* ==================================================

青岛居民峰谷电智能评估系统

JavaScript V5.2

第一部分

================================================== */



// ===============================
// 青岛居民电价数据库
// ===============================


const QingdaoPrice={


normal:{


first:0.5469,

second:0.5969,

third:0.8469


},


nonHeating:{


peak:{


first:0.5769,

second:0.6269,

third:0.8769


},


valley:{


first:0.3769,

second:0.4269,

third:0.6769


}


},



heating:{


peak:{


first:0.5769,

second:0.6269,

third:0.8769


},


valley:{


first:0.3469,

second:0.3969,

third:0.6469


}


}



};









// ===============================
// 基础读取函数
// ===============================



function getValue(id){


let obj=document.getElementById(id);



if(!obj){

return "";

}



return obj.value;


}







function getNumber(id){


let value=parseFloat(getValue(id));


if(isNaN(value)){


return 0;


}


return value;


}









// ===============================
// 能效系数
// ===============================


function efficiency(level){



switch(level){



case "1":

return 0.85;



case "2":

return 1;



case "3":

return 1.15;



default:

return 1.08;



}



}









// ===============================
// 家庭基础用电
// ===============================



function calculateFamily(){



let people=getNumber("people");

let area=getNumber("houseArea");



let result=0;



// 人员基础

result += people*100;



// 面积影响

result += area*0.8;






let family=getValue("familyType");



switch(family){


case "twins":

result+=300;

break;



case "triplets":

result+=500;

break;



case "elderChild":

result+=350;

break;



case "large":

result+=450;

break;



default:

break;



}



return result;



}









// ===============================
// 空调计算模型
// ===============================



function calculateAir(){



let power={


"1":0.8,

"2":1.2,

"3":1.8,

"4":2.2,

"5":4.5


};





let rooms=[



["livingAir","livingLevel"],

["masterAir","masterLevel"],

["secondAir","secondLevel"],

["childAir","childLevel"],

["studyAir","studyLevel"]



];





let total=0;





rooms.forEach(function(room){



let type=getValue(room[0]);



if(type && type!=="0"){



total +=

power[type]

*

300

*

efficiency(
getValue(room[1])
);



}



});







let time=getValue("airTime");



let factor=0.7;



if(time==="low"){


factor=0.4;


}


if(time==="normal"){


factor=0.7;


}


if(time==="night"){


factor=0.6;


}


if(time==="all"){


factor=1;


}





return Math.round(
total*factor
);



}









// ===============================
// 冰箱计算
// ===============================



function calculateFridge(){



let type=getValue("fridgeType");

let count=getNumber("fridgeNum");



let fridge={



"1":90,

"2":130,

"3":180,

"4":260,

"5":320,

"6":250



};



let result=



(fridge[type]||0)

*

count;



result*=efficiency(
getValue("fridgeLevel")
);



return Math.round(result);



}
/* ==================================================

script.js V5.2

第二部分

================================================== */







// ===============================
// 洗衣系统计算
// ===============================



function calculateLaundry(){



let total=0;



// 主洗衣机


let washer=getValue("washer");



if(washer==="1"){


total+=50;


}



if(washer==="2"){


total+=70;


}






// 烘干设备


let dryer=getValue("dryer");



if(dryer==="1"){


total+=120;


}



if(dryer==="2"){


total+=220;


}





// 特殊洗衣设备



let special=getValue("specialWasher");



if(special==="1"){


total+=35;


}



if(special==="2"){


total+=30;


}



if(special==="3"){


total+=65;


}







// 洗衣频率



let frequency=getValue("washFrequency");



if(frequency==="low"){


total*=0.6;


}



if(frequency==="normal"){


total*=1;


}



if(frequency==="high"){


total*=1.4;


}



if(frequency==="veryHigh"){


total*=1.8;


}






return Math.round(total);



}









// ===============================
// 热水系统计算
// ===============================



function calculateWater(){



let type=getValue("waterType");



let result=0;





// 燃气热水器

if(type==="gas"){



let size=getValue("gasSize");



if(size==="12L"){


result=40;


}



if(size==="16L"){


result=55;


}



if(size==="20L"){


result=70;


}



if(size==="24L"){


result=85;


}



if(size==="26L"){


result=100;


}



}








// 电热水器


if(type==="electric"){



let size=getValue("electricSize");



if(size==="40L"){


result=500;


}


if(size==="50L"){


result=650;


}



if(size==="60L"){


result=800;


}



if(size==="80L"){


result=1000;


}



if(size==="100L"){


result=1200;


}






// 谷电运行降低费用


if(
getValue("electricMode")==="valley"

){


result*=0.85;


}



}









// 空气能


if(type==="air"){



result=450;



}







// 集中热水


if(type==="central"){



if(
getValue("pump")==="yes"

){


result=150;


}

else{


result=50;


}



}






return Math.round(result);



}











// ===============================
// 厨房设备计算
// ===============================



function calculateKitchen(){



let devices={



rice:30,


microwave:25,


airFryer:35,


induction:70,


oven:100,


steamOven:130,


dishwasher:150,


blender:20,


coffee:50,


waterPurifier:100,


garbage:30,


sanitize:50,


ice:100



};



let total=0;





for(let item in devices){



if(
getValue(item)==="1"

){


total+=devices[item];


}



}




return total;



}









// ===============================
// 娱乐办公计算
// ===============================



function calculateOffice(){



let total=0;



// 电视

total +=

getNumber("tv")

*

40;





// 台式电脑

total +=

getNumber("desktop")

*

150;






// 笔记本

total +=

getNumber("laptop")

*

40;







// 游戏设备

total +=

getNumber("game")

*

200;






return total;



}









// ===============================
// 智能家居影响
// ===============================



function calculateSmart(){



let score=50;



if(
getNumber("smartSocket")>0

){


score+=8;


}





if(
getNumber("smartSwitch")>0

){


score+=5;


}





if(
getNumber("smartLight")>0

){


score+=5;


}





if(
getNumber("smartCurtain")>0

){


score+=3;


}





if(
getNumber("smartLock")>0

){


score+=2;


}





if(
getNumber("energySystem")>0

){


score+=15;


}







return score;



}









// ===============================
// 总耗电计算
// ===============================



function calculateTotalElectric(){



let total=0;



total+=calculateFamily();



total+=calculateAir();



total+=calculateFridge();



total+=calculateLaundry();



total+=calculateWater();



total+=calculateKitchen();



total+=calculateOffice();






return Math.round(total);



}
/* ==================================================

script.js V5.2

第三部分

================================================== */







// ===============================
// 峰谷电使用比例
// ===============================



function calculateValleyRatio(){



let ratio=0.35;



let day=getValue("dayStatus");





if(day==="away"){


ratio+=0.15;


}



if(day==="elderHome"){


ratio-=0.05;


}



if(day==="childHome"){


ratio-=0.05;


}



if(day==="elderChild"){


ratio-=0.08;


}



if(
getValue("washTime")==="valley"

){


ratio+=0.08;


}






// 智能设备提升


ratio +=

(calculateSmart()-50)

*

0.003;








if(ratio>0.7){


ratio=0.7;


}



if(ratio<0.2){


ratio=0.2;


}




return ratio;



}









// ===============================
// 阶梯档位
// ===============================



function getPriceLevel(kwh){



if(kwh<=2520){


return "first";


}



if(kwh<=4800){


return "second";


}



return "third";



}









// ===============================
// 普通电费计算
// ===============================



function normalElectricBill(kwh){



let level=

getPriceLevel(kwh);



let price=

QingdaoPrice.normal[level];



return kwh*price;



}









// ===============================
// 峰谷电费计算
// ===============================



function valleyElectricBill(kwh){



let level=

getPriceLevel(kwh);



let valley=

calculateValleyRatio();



let peak=

1-valley;






// 青岛家庭：

// 非采暖期约7个月

// 采暖期约5个月



let summer=

kwh*0.58;



let winter=

kwh*0.42;







let summerCost=



summer*

(

peak*

QingdaoPrice.nonHeating.peak[level]

+

valley*

QingdaoPrice.nonHeating.valley[level]

);



let winterCost=



winter*

(

peak*

QingdaoPrice.heating.peak[level]

+

valley*

QingdaoPrice.heating.valley[level]

);



return {


summer:summerCost,


winter:winterCost,


total:

summerCost+winterCost



};



}









// ===============================
// 用电结构
// ===============================



function electricityStructure(){



let list={



空调:

calculateAir(),



冰箱:

calculateFridge(),



洗衣:

calculateLaundry(),



热水:

calculateWater(),



厨房:

calculateKitchen(),



办公娱乐:

calculateOffice(),



基础生活:

calculateFamily()



};





let total=0;



for(let key in list){


total+=list[key];


}







let output=[];




for(let key in list){



let percent=0;



if(total>0){


percent=

Math.round(
list[key]/total*100
);


}



output.push(

key+
" "+
percent+
"%"

);



}




return output;



}









// ===============================
// 家庭画像
// ===============================



function familyInfo(){



let arr=[];



let family=getValue("familyType");



switch(family){



case "twins":

arr.push("双胞胎家庭");

break;



case "triplets":

arr.push("三胞胎家庭");

break;



case "elderChild":

arr.push("三代同堂家庭");

break;



case "large":

arr.push("多人家庭");

break;



default:

arr.push("普通家庭");

}



let area=getNumber("houseArea");



if(area>=160){


arr.push("大户型住宅");


}

else if(area>=120){


arr.push("中大户型住宅");


}

else{


arr.push("普通住宅");


}





return arr.join("，");



}









// ===============================
// 峰谷推荐星级
// ===============================



function starLevel(save){



if(save>=500){


return "★★★★★";


}



if(save>=300){


return "★★★★";


}



if(save>=150){


return "★★★";


}



if(save>=50){


return "★★";


}



return "★";



}









// ===============================
// 节能建议
// ===============================



function getAdvice(save){



let arr=[];



if(save>=300){



arr.push(

"家庭夜间可转移用电较多，非常适合峰谷电。"

);


}

else{


arr.push(

"当前家庭峰谷优势一般，可优先优化用电时间。"

);


}





if(
getValue("washTime")!=="valley"

){



arr.push(

"建议洗衣机、烘干机调整到谷电时间运行。"

);



}





if(
getValue("waterType")==="electric"

){


arr.push(

"电热水器建议设置夜间谷电加热。"

);


}





if(
getNumber("smartSocket")===0

){



arr.push(

"可增加智能插座管理待机设备。"

);


}





return arr;



}









// ===============================
// 主计算函数
// ===============================



function calculatePower(){



try{





let kwh=

calculateTotalElectric();





let normal=

normalElectricBill(kwh);





let valley=

valleyElectricBill(kwh);





let save=

normal-valley.total;





let score=

Math.round(
calculateValleyRatio()*100
);







let result=

document.getElementById("result");







result.innerHTML=`



<div class="result-box">



<h2>
家庭用电智能分析结果
</h2>



<p>

家庭画像：

<b>

${familyInfo()}

</b>

</p>





<p>

预计全年用电：

<b>
${kwh}
</b>

度

</p>






<h3>
电费对比
</h3>



<p>

普通居民电费：

<b>
${normal.toFixed(2)}
</b>

元/年

</p>




<p>

峰谷分时电费：

<b>
${valley.total.toFixed(2)}
</b>

元/年

</p>




<p>

预计节省：

<b>

${save.toFixed(2)}

</b>

元/年

</p>







<h3>
季节费用
</h3>


<p>

非采暖期：

${valley.summer.toFixed(2)}

元

</p>



<p>

采暖期：

${valley.winter.toFixed(2)}

元

</p>







<h3>
峰谷适配度
</h3>


<div class="score">


${starLevel(save)}

<br>

${score}%


</div>






<h3>
年度用电结构
</h3>



<ul>


${
electricityStructure()
.map(
x=>"<li>"+x+"</li>"
)
.join("")
}



</ul>






<h3>
节能建议
</h3>


<ul>


${
getAdvice(save)
.map(
x=>"<li>"+x+"</li>"
)
.join("")
}



</ul>




</div>



`;







}

catch(error){



document.getElementById("result").innerHTML=`

<div class="result-box">


<h3>
系统提示
</h3>


<p>

计算出现异常，请检查选项后重新分析。

</p>


</div>


`;



console.error(error);



}





}









// ===============================
// 热水选择显示控制
// ===============================



function changeWaterType(){



let type=getValue("waterType");




let ids=[


"gasBox",

"electricWaterBox",

"airWaterBox",

"centralWaterBox"


];





ids.forEach(function(id){



let box=document.getElementById(id);



if(box){


box.style.display="none";


}



});







if(type==="gas"){


document.getElementById("gasBox").style.display="block";


}



if(type==="electric"){


document.getElementById("electricWaterBox").style.display="block";


}



if(type==="air"){


document.getElementById("airWaterBox").style.display="block";


}



if(type==="central"){


document.getElementById("centralWaterBox").style.display="block";


}



}




let js = 'amazing';
if (js === 'amazing') alert('javascript is Fun!');
console.log(34 - 23 - 4 - 533 - 24 - 4 - 3 - 4 - 4);
console.log("XEBI");
let fristName = "XEBI";
//console
console.log(fristName);
let javascriptisfun = true;
console.log(javascriptisfun)

console.log(typeof true);
console.log(typeof 'jonas');
console.log(typeof 34);
console.log(typeof javascriptisfun);
const now = 2025;
const agexebi = now - 2019;
const ageropa = now - 2016;
console.log(agexebi, ageropa);
//these ar mathemathecal operators  
console.log(agexebi * 2, agexebi / 10, 2 ** 3);
//2 **3 means 2 to the power of 3= 2 * 2 * 2 = 8
//const FristName = 'xebi';
const lastName = 'otoo';

//these ar assignment operators
let x = 10 + 5;//15
x += 10;//x = x + 10 = 
x *= 5;//x = x * 5 = 75
console.log(x);
console.log(agexebi > ageropa);
console.log(agexebi >= 18)

const marksheight = 1.95;
const marksweight = 92;
const johnheight = 1.69;
const johnweight = 78;
//BMI = weight / height ** 2
console.log(marksweight / marksheight ** 2);
console.log(johnweight / johnheight ** 2);
const marksBmi = marksweight / marksheight ** 2;
const johnBmi = johnweight / johnheight ** 2;
const markHigherBMI = marksBmi > johnBmi;
console.log(markHigherBMI);
const marksmorethan = marksBmi > johnBmi;
if (marksBmi > johnBmi) {
    console.log(`Mark's BMI ${marksBmi} is higher than jhon's BMI ${johnBmi}😁`);
} else {
    console.log(`Mark's BMI ${marksBmi} is lower than jhon's BMI ${johnBmi}😑`);
}

/*
const firstName = 'xebi';
const job = 'programmer';
const birthyear = 2006;
const year = 2025;
const country = 'Ghana';
//using template literal 
const xebi = `i'm ${firstName} a ${year - birthyear} years old ${job} living in ${country}`;
console.log(xebi);

//using backticks to write multile lines 
console.log(`hi im ur father zyad`)
//persons age
const age = 11;
//if the person is greater than or equal to the requried age
const isoldenough = age >= 12;
console.log(isoldenough);
if (age >= 12) {
    console.log('xebi can start driving 🚙😂')
}
else {
    const yearsLeft = 18 - age;
    console.log(`xebi u ar ${yearsLeft}years so u can neva drive sorry :)`);
}
const birthYear = 2012;

let century;
if (birthYear <= 2000) {
    century = 20;
} else {
    century = 21;
}
console.log(century);

//converting a string    into a number
const inputyear = '2025';
console.log(Number(inputyear), inputyear);
console.log(Number(inputyear) + 18);
console.log('hi i am ' + 'xebi' + ' and i love fauzia ');


console.log(Boolean(0));
console.log(Boolean(undefined));
console.log(Boolean('jonas'));
console.log(({}));
console.log((''))

const money = 10,000;
if (money) {
    console.log("Don't spend it all");
} else {
    console.log('You should get a job');
}

let height;
if (height) {
    console.log('yay! Heaight is defined');
} else {
    console.log('height is undefined')
}
*/
/*
const age = 18;
if (age === 18) console.log('You just became an Adult');


const zuriel = prompt(`DO YOU LOVE ME`);

console.log(zuRiel);
if (zuRiel == yes) {
    console.log('I Love You Too');
}
*/



const favourite = prompt(`Wht is ur fav num`);
console.log(favourite);
if (favourite == 67) {
    console.log('Dats ma fav Too');
}



const zuriel = prompt('HAVE YOU PRAYED');
console.log(zuriel);
if (zuriel == 'yes') {
    console.log('GOOD');
} else if (zuriel == 'maybe') {
    console.log('OH WHY!😞')
} else {
    console.log('GO AND PRAY')

}

const hasDrivesLicence = false;
const hasGoodVision = true;
console.log(hasDrivesLicence && hasGoodVision);

if (hasDrivesLicence && hasGoodVision) {
    console.log('Xebi must drive!😏🙄');
} else {
    console.log('Xebi sorry u cant drive 😞😔')
}



const dolphinsScore = 96 + 108 + 89;
const kolasScore = 88 + 91 + 110;
console.log(dolphinsScore, kolasScore);
const dolphinsScoreAverageScore = 'dolphinsScore';
console.log(dolphinsScore / 3);
const kolasScoreAverageScore = 'kolasScore';
console.log(kolasScore / 3);
if (dolphinsScore > kolasScore) {
    console.log(`dolphins score ${dolphinsScore} makes them the  winner😱`);
} else if (dolphinsScore < kolasScore) {
    console.log('Team koalas win 💎');
} else if (dolphinsScore === kolasScore) {
    console.log('None won');
}

/*
const day = 'monday';
switch (day) {
    case 'monday':
        console.log('wht a wonderful day');
        break;
    case "tuesday":
        console.log('go to work');
        break;
    case 'wednesday':
        console.log('eat my wife');
        break;
    case 'thursday':
        console.log('wow im happy');
        break;
    case 'friday':
        console.log('evth nice today');
        break;
}
*/
const day = 'thursday';
if (day === 'monday') {
    console.log('Breakfast')
} else if (day === 'tuesday') {
    console.log('Sleep')

} else if (day === 'wednesday' || day === 'thursday') {
    console.log('Workout')
    console.log('OUTING')

} else if (day === 'friday') {
    console.log('LOVE IT')

} else if (day === 'saturday' || day === 'sunday') {
    console.log('Armanii live concert')

} else {
    console.log('not a valid day');
}
//conditional ternary
const age = 1;
age >= 18 ? console.log('i love water 💦') :
    console.log('I Love wine🍷');

const drink = age >= 18 ? 'water' : 'wine🍷';
console.log(drink);

let drink2;
if (age >= 18) {
    drink2 = 'wine';
} else {
    drink2 = 'water'
}
console.log(drink2);

//challenge
const bill = 40;
const tip = bill <= 300 && bill >= 50 ? bill * 0.15 : bill * 0.2;
console.log(`the bill was ${bill} and the tip was ${tip} and the total value ${bill + tip}`);

//conditional tenary
const fauzia = 'truelove';
fauzia === 'fakelove' ? console.log('she loves you') :
    console.log('she doesnt love you bro');


//conditional tenary
const dogAge = 6;
dogAge >= 30 ? console.log("Ready for training") :
    console.log("Too young to train");

const time = 6;
time === 8 ? console.log("⏰ It's time to take your meds!") :
    console.log("🕒 Not med time yet."

    )
const hasEnoughWater = false;
hasEnoughWater === "haswater" ? console.log('has enough water') :
    console.log("has no water");

//conditional tenary end fuction declaration
function canGoForWalk(isTired, hasLeash) {
    return !isTired && hasLeash ? 'can go for a walk' :
        'can not go for walk';
}
const canGoForWalkresult = canGoForWalk(false, true)
console.log(canGoForWalkresult);
/*
function dogSize(weight) {
    return weight < 10 && 10 <= !weight < 25 && weight >= 25 ? 'medium dog' :
        'small dog';
}
const dogsizeresult = dogSize(23);
console.log(dogsizeresult);
*/
function dogSize(weight) {
    return weight >= 10 && weight < 25
        ? "medium dog"
        : "small dog";
}

const dogsizeresult = dogSize(23);
console.log(dogsizeresult); // ✅ medium dog


function canGetTreat(isObedient, hasEaten) {
    return isObedient && hasEaten ? 'can get treat' :
        'can not get treat';
}
const canGetTreatresult = canGetTreat(true, true)
console.log(canGetTreatresult);

function shouldBathDog(isDirty, isSick) {
    return isDirty && !isSick ? "time for bath" :
        "no bath time";
}
const bathresult = shouldBathDog(true, false)
console.log(bathresult);


function dogwalk(isRaining, hasLeash) {
    return !isRaining && hasLeash ? "Take the dog for a walk🐩" :
        "DO not take the dog for a walk🐕"
}
const dogwalkresult = dogwalk(false, true);
console.log(dogwalkresult);

function dogPlay(isRaining, isSick) {
    if (isRaining && !isSick) {
        console.log("✅ 🐾 Time to play outside!");
    } else {
        console.log("🚫 No playtime today.")
    }
}
const dogPlayResult = dogPlay(true, false);

function dogTrain(ageInMth, badWeather, aggressive, space) {
    return ageInMth > 6 && !badWeather && !aggressive || space ? "✅ Dog is ready for training!" :
        "❌ Dog cannot join training today.";
}
const dogTrainResult = dogTrain(12, false, false, true)
console.log(dogTrainResult);

//js obect method(mordern method)
const names = {
    fname: "xebi",
    lname: "otoo",
    age: 19,
    friends: ["Moses", "zot", "jewel"],
    greet() {
        return `hi i have ${this.friends.length} friends`;
    }

}

console.log(names.greet());
//eg 2
const dog = {
    breed: "dobberman",
    age: 3,
    Response: function () {
        return `hello im ${this.breed}`
    }
}
console.log(dog.Response())
//eg3
const dogs = {
    breed: "dobberman",
    age: 3,
    Response: function () {
        return "hello im"
    }
}
console.log(dog.Response());
//challenge on object
const dogo = {
    names: "nova",
    breed: "dobberman",
    age: 2,
    say() {
        return `woof! i'm ${this.names} a ${this.age} yr old ${this.breed}`;
    }
}
console.log(dogo.say());
//challenge 2
const student = {
    fristName: "othniel",
    lastname: "otoo",
    scores: [32, 33, 4, 3, 44],
    fullName() {
        return `${this.fristName} ${this.lastname}`;
    },
    averageScore() {
        const total = this.scores.reduce((a, b) => a + b)
        return total / this.scores.length;

    },
    passStatus() {
        return this.averageScore() <= 60 ? "Passed" : "failed";
    },
    calTotal() {
        const mCalc = this.scores.reduce((a, b) => a + b);
        return `the total is:${mCalc}`
    },
    multiply() {
        const times = this.scores.reduce((a, b) => a + b)
        const dones = 30 * this.scores.length;
        return `the total is:${times} and after multiplying its:${dones}`;

    }
}
console.log(student.fullName());
console.log(student.averageScore());
console.log(student.passStatus());
console.log(student.calTotal());
console.log(student.multiply());

const gradeStudent = {
    firstName: "Caleb",
    lastName: "ofori",
    gradeLevel: 7,
    score: [23, 43, 12, 34, 56, 89],
    fullName() {
        return `${this.firstName} ${this.lastName}`;
    },
    averageScore() {
        const avg = this.score.reduce((a, b) => a + b)
        return avg / this.score
    },


}
console.log(gradeStudent.fullName());


const per = {
    nnamee: "xebi",
    job: "software engineer",
    birthyear: 2006,
    greet() {
        return `hi im xebi,en im ${2025 - this.birthyear} yrs old im also a ${this.job}`
    }
}
console.log(per.greet());

//challenge
const mark = {
    fName: "xebi",
    lName: "otoo",
    mass: 78,
    height: 1.69,
    markksBMI() {
        const Bmi = this.mass / this.height ** 2
        return Bmi
    }
}
const jhon = {
    fnmae: "jhon",
    lname: "smith",
    mass: 92,
    height: 1.95,
    jhonBmi() {
        return jBmi = this.mass / this.height ** 2

    }
}
console.log(mark.markksBMI())
console.log(jhon.jhonBmi())

const markBMI = mark.markksBMI();
const jhonBMI = jhon.jhonBmi();

if (mark.markksBMI() > jhon.jhonBmi()) {
    console.log(`Mark's BMI:${markBMI.toFixed(2)}is higher than john's BMI:${jhonBMI.toFixed(2)}`)
}

for (let rep = 10; rep <= 1; rep++) {
    console.log('hello boy');
}

const brother = {
    myName: "othniel",
    otherNmae: "otoo",
    currentAcc: 5000,
    age: 16,
    myinfo() {
        const accBalnace = this.currentAcc + 50000

        return accBalnace;
    }
}

const sister = {
    myName: "Iris",
    otherNmae: "Amoah",
    currentAcc: 9000,
    age: 21,
    myinfo() {
        const accBalnace = this.currentAcc + 50000

        return accBalnace;
    }
}
console.log(brother.myinfo());
console.log(sister.myinfo());

const brotherTruth = brother.myinfo();
const sisterTruth = sister.myinfo();

if (brother.myinfo() > sister.myinfo()) {
    console.log(`othnielotoo acc is :${brotherTruth}is higher than iris acc:${sisterTruth}`)
} else if (brother.myinfo() < sister.myinfo()) {
    console.log(`othnielotoo acc is :${brotherTruth}is lesser than iris acc:${sisterTruth}`)
} 

//
// This is only a SKELETON file for the 'Line Up' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

var numberHolder1 = null;
var numberHolder2 = null;
var numberTwoFinal = null;
var numberFinal = null; 

export const getLastTwoNumber = (number) => {
  numberHolder2 =  number.toString().slice(-2);
  return numberHolder2
}

export const getLastNumber = (number) => {
  numberHolder1 =  number.toString().slice(-1);
  return numberHolder1
}

export const format = (name, number) => {
  numberTwoFinal = getLastTwoNumber(number);
  numberFinal = getLastNumber(number);
  
  if (numberFinal === "1" && numberTwoFinal != "11" ) {
    return name + ", you are the " + number.toString() + "st customer we serve today. Thank you!"
  } else if (numberFinal === "2" && numberTwoFinal != "12"){
    return name + ", you are the " + number.toString() + "nd customer we serve today. Thank you!"
  } else if (numberFinal === "3" && numberTwoFinal != "13"){
    return name + ", you are the " + number.toString() + "rd customer we serve today. Thank you!"
  } else {
    return name + ", you are the " + number.toString() + "th customer we serve today. Thank you!"
  }
};

format("Marrence", 12);
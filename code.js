import { create, all } from 'mathjs';
var math = create(all, {
  number: "BigNumber",
  precision: 512,
});
var alph =
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~ ";
var asciiValues = getAsciiTable();
var nume = IV();
var test = shittyRadix("hello", 95, 2, "conversion");
console.log(test);
var t2 = shittyRadix(test, 2, 95, "reversion");
var t3 = shittyRadix(t2, 95, 3, 'conversion');
var t4 = shittyRadix(t3, 2, 95, 'reversion');
console.log(t3)
console.log(t4);
console.log(keyName(asciiValues, "h"));
var str = "kcufosrotdedaeheb";           
var blok = stupidFuckingPKCS7(str, "non-binary");   
console.log(blok);
var out = blok["block:1"];
out = out.join("");
console.log(out);
out = BigInt(BigInt("0b" + out).toString(10));
console.log(out.length);
out = out.toString(2);
while (out.length < 128) {
  out = "0" + out;
}
var pout = BigInt('0b' + (out))
console.log(pout);
var blok2 = stupidFuckingPKCS7(out, "binary");
console.log(blok2);
var nume = IV();    
pout = (pout.toString(10));
console.log(exactLog(nume, 10));
var num = math.bignumber(pout);
var bas = math.bignumber(nume.toString() + nume);
var tar = math.log(num, bas);
console.log(Object.keys(blok).length);
var result = math.round(math.pow(bas, tar.toString().substring(0, 44)));                      
console.log(BigInt(math.format(result, { notation: "fixed" })));
var p = +("" + math.log(num, bas).toString().substring(2, 43));
console.log(BigInt('0b' + p.toString(2)).toString(10));
while (p.toString().length < 8){
  p = "0" + p;
}
console.log(p);
var t = BigInt(math.format(result, { notation: "fixed" }));
t = t.toString(2);
while (t.length < 128) {
  t = "0" + t;
}
console.log(t)
var blok4 = stupidFuckingPKCS7(t, "binary");
console.log(stupidFuckingPKCS7(stupidFuckingPKCS7(blok4, "non-binary"), "binary"));
var tnum = math.bignumber(4);
var pnum = math.bignumber(2);
tnum = math.log(tnum, pnum);
console.log(math.format(math.round(tnum), { notation: "fixed" }));
var tet = "this is a sentence"
var tep = jormungandr(tet, 94);
console.log(tep);
var tep2 = notASnake(tep, 94);
console.log(tep2)
//136
var btf = BTF313("010010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000");
//console.log(btf)
function BTF313(input){
  var output = '';
  var text = pad(input);
}
function pad(input){
  var output = {};
  var length = input.length;
  input = input.split('');
  var e = 512 - (length % 512);
  if (e == 0){
    output["block:0"] = input
  }
  if (e >= 136){
    var i = e; 
    while (i>137){
      var l = input.length;
      input.push('0');
      i = 512 - (l % 512);
    }
    input.push("0110101101100011011101010110011001101111011100110111001001101111011101000110010001100101011001000110000101100101011010000110010101100010")
  }
  input = input.join('').split('');
  if (e<136){
    input = input.join('');
    input.padEnd(input.length + (376 + e), '0');
    input = input.concat("0110101101100011011101010110011001101111011100110111001001101111011101000110010001100101011001000110000101100101011010000110010101100010");
    console.log(input.length)
  }
}
function notASnake(input, base){
  var output = [];
  var string = input.split('');
  string = string.reverse()
  var num = math.bignumber(0);
  for (var i=0; i<string.length; i++){
    var alphabet = getBaseAlphabet(base).split('');
    var index = alphabet.indexOf(string[i])
    var power = math.multiply(index, math.pow(math.bignumber(base), math.bignumber(i)));
    num = math.add(num, power);
  }
  num = BigInt(math.format(num, {notation: "fixed"})).toString(2);
  num = num.padStart(num.length + (8 - (num.length % 8)), "0");
  for (var i=0; i<num.length/8; i++){
    var section = asciiValues[parseInt(num.substring(0 + (8*i), 8 + (8*i)), 2)]
    output.push(section);
  }
  output = output.join('');
  return output;
}
function jormungandr(input, base){
  var output = '';
  var string = input.split('');
  var expansionOut = [];
  for (var i=0; i<string.length; i++){
    string[i] = (+keyName(asciiValues, string[i])).toString(2).padStart(8, '0')
  }
  string = string.join('');
  string = BigInt("0b" + string)
  string = math.bignumber(math.format(string, {notation: "fixed"}).toString());
  var log = math.round(math.log(string, math.bignumber(base)));
  log = Number(math.format(log, { notation: "fixed"}))
  for (var i=0; i<log; i++){
    var next = getBaseAlphabet(base).split('');
    var relative = math.mod(math.floor(math.divide(string, math.pow(math.bignumber(base), i))), base)
    var equivalent = next[relative]
    expansionOut.unshift(equivalent);
  }
  return(expansionOut.join(''));
}
function bStrSort(str){
  var output = '';
  for (var i=0; i<str.length/8; i++){
    var num = parseInt(str.substring(i*8, (i+1)*8), 2);
    var char = asciiValues[num.toString()];
    output = output.concat(char);
  }
  return output;
}
function IV() {
  var iv = "";
  var array = new Uint32Array(4);
  var list = window.crypto.getRandomValues(array);
  for (var i = 0; i < list.length; i++) {
    var num = list[i];
    num = num.toString(2).padStart(32, "0");
    iv = iv.concat(num);
  }
  return iv;
}
function stupidFuckingPKCS7(n, operation) {
  if (operation == "non-binary") {
    var blocks = {};
    var l = n.length;
    var r = 16 - mod(l, 16);
    var a = Math.floor(l / 16) + 1;
    for (var i = 0; i < a; i++) {
      var block = n.slice(i * 16, (i + 1) * 16).split("");
      for (var k = 0; k < 16; k++) {
        if (i == a - 1) {
          if (k - mod(l, 16) < 0) {
            var d = +keyName(asciiValues, block[k]);
            var h = "0x" + d.toString(16);
            h = hBin(h).padStart(6, "0");
            block[k] = h;
          } else {
            var hex = dHex(r);
            hex = hBin(hex);
            block[k] = hex;
          }
        } else if (i != a - 1) {
          var d = +keyName(asciiValues, block[k]);
          var h = "0x" + d.toString(16);
          h = hBin(h).padStart(6, "0");
          block[k] = h;
        }
      }
      blocks["block" + ":" + (i + 1)] = block;
    }
    return blocks;
  } else if (operation == "binary") {
    if (typeof n == "string") {
      var object = {};
      n = n.split('');
      var length = n.length;
      var blocks = n.length / 128;
      for (var x=blocks; x>0; x--){
        var push = [];
        var partition = n.splice((x*128)-128);
        for (var i=length/8; i>0; i--){
          var splice = partition.splice((i*8)-8);
          push.unshift(splice.join(''));
        }
        var order = x - (blocks) + 1;
        object["block:" + order] = push;
      }
      n = object;
    }
    if (typeof n == "object") {
      var output = "";
      var blocks = n;
      var a = Object.keys(n).length
      var last = n["block:" + a];
      var check = parseInt(last[last.length-1], 2);
      var c = 0;
      for (var i=0; i<last.length; i++){
        var character = parseInt(last[i], 2);
        if (character == check){
          c += 1;
        }
      }
      if (c == check){
        n["block:" + a].splice(16-c);
      }
      if (c == 16){
        delete n["block:" + a];
        a -= 1;
      }
      for (var i=0; i<a; i++){
        var blockk = n["block:" + (i+1)];
        var length = n["block:" + (i+1)].length;
        for (var x=0; x<length; x++){
          blockk[x] = asciiValues[parseInt(blockk[x], 2)];
        }
        n["block:" + (i+1)] = blockk.join('');
        output = output.concat(n["block:" + (i+1)])
      }
    }
    return output;
  }
}

function shittyRadix(n, radix, target, operation) {
  if (n == undefined) {
    console.log("Error: Input undefined" + "\n" + "Source: 'shittyRadix'");
    return;
  }
  var b = target;
  if (operation == "conversion") {
    var current = getBaseAlphabet(b);
    var c2 = getBaseAlphabet(radix);
    current = current.split("");
    var next = getBaseAlphabet(target);
    next = next.split("");
    var output = [];
    var tput = 0n;
    n = n.toString().split("").reverse();
    for (var i = 0; i <= n.length - 1; i++) {
      var k = n[i];
      k = c2.indexOf(k);
      k = BigInt(k) * BigInt(BigInt(radix) ** BigInt(i));
      tput += k;
    }
    n = tput;
    var tempN = n;
    if (tempN === 0n) {
      output.push(current[0]);
    } else {
      for (var i = 0; i <= BigInt(exactLog(n, target)); i++) {
        n = BigInt(n);
        b = BigInt(b);
        var v = mod(n / b ** BigInt(i), b);
        var k = +Number(v);
        var t = current[k];
        output.push(t);
      }
      output = output.reverse();
      return output.join("");
    }
  }
  if (operation == "reversion") {
    var current = getBaseAlphabet(radix);
    var next = getBaseAlphabet(target);
    next = next.split("");
    current = current.split("");
    var output = 0n;
    n = n.toString().split("").reverse();
    for (var i = 0; i <= n.length - 1; i++) {
      var k = n[i];
      k = next.indexOf(k);
      k = BigInt(k) * BigInt(BigInt(radix) ** BigInt(i));
      output += BigInt(k);
    }
    output = BigInt(output.toString().split("").join(""));
    output = shittyRadix(output, 10, target, "conversion");
    return output;
  }
}

function keyName(object, target) {
  for (var key in object) {
    if (Object.prototype.hasOwnProperty.call(object, key)) {
      if (object[key] == target) {
        return key;
      }
    }
  }
}
function mod(n, m) {
  return ((n % m) + m) % m;
}
function concatenator(list) {
  var output = "";
  for (var i = 0; i < list.length; i++) {
    output = output.concat(list[i]);
  }
  return output;
}
function asciiTranslator(string, type) {
  var outputList = [];
  var outputString = "";
  if (type == "alphabetical") {
    for (var i = 0; i < string.length; i++) {
      var character = string.charAt(i);
      var asciiValue = keyName(asciiValues, character);
      outputList.push(asciiValue);
    }
    return outputList;
  } else if (type == "numerical") {
    for (var i = 0; i < string.length; i++) {
      var character = string[i];
      var asciiValue = asciiValues[character];
      outputString = outputString.concat(asciiValue);
    }
    return outputString;
  }
}

function getAsciiTable() {
  var ascii = {};
  var character;
  for (var i = 0; i < 127; i++) {
    character = String.fromCodePoint(i);
    ascii[i] = i;
    ascii[i] = character;
  }
  return ascii;
}
function sortTable(base) {
  var output = [];
  var current = getBaseAlphabet(base);
  current = current.split("");
  for (var i = 0; i < Object.keys(asciiValues).length; i++) {
    var character = asciiValues[i];
    if (current.indexOf(character) !== -1) {
      output.push(character);
    }
  }
  return output;
}
// anything below is none of my work because I was too lazy to code specifically this
function getBaseLog(base, value) {
  return Math.log(value) / Math.log(base);
}
function getBaseAlphabet(base) {
  if (base < 2 || base > 128) {
    throw new Error("Base must be between 2 and 128");
  }
  return alph.substring(0, base);
}
function getCharFromValue(value, base) {
  var alphabet = getBaseAlphabet(base);
  if (value < 0 || value >= base) {
    throw new Error("Value out of range for Base " + base);
  }
  return alphabet.charAt(value);
}
function getValueFromChar(character, base) {
  var alphabet = getBaseAlphabet(base);
  var index = alphabet.indexOf(character);
  if (index === -1) {
    throw new Error(
      "Character '" + character + "' is not valid in Base " + base,
    );
  }
  return index;
}
function exactLog(n, base) {
  var bigN = BigInt(n);
  var bigBase = BigInt(base);
  var log = 0;
  while (bigN >= bigBase) {
    var tempBase = bigBase;
    var tempLog = 1;
    while (bigN >= tempBase ** 2n) {
      tempBase = tempBase ** 2n;
      tempLog *= 2;
    }
    bigN = bigN / tempBase;
    log += tempLog;
  }
  return log;
}
function byteLength(str) {
  var count = 0;
  for (var i = 0; i < str.length; i++) {
    var code = str.charCodeAt(i);

    if (code < 0x80) {
      count += 1;
    } else if (code < 0x800) {
      count += 2;
    } else if (code >= 0xd800 && code <= 0xdbff && i + 1 < str.length) {
      var nextCode = str.charCodeAt(i + 1);
      if (nextCode >= 0xdc00 && nextCode <= 0xdfff) {
        count += 4;
        i++;
      } else {
        count += 3;
      }
    } else {
      count += 3;
    }
  }
  return count;
}
function dHex(dec) {
  return "0x" + dec.toString(16);
}
function hBin(hexString) {
  var normalizedHex = hexString.startsWith("0x") ? hexString : "0x" + hexString;
  return BigInt(normalizedHex).toString(2).padStart(8, "0");
}
function preciseLog(x, b, precision = 20) {
  const scale = 10n ** BigInt(precision + 5);
  const targetScale = 10n ** BigInt(precision);
  const bigX = BigInt(x) * scale;
  const bigB = BigInt(b) * scale;
  const lnX = bigintLn(bigX, scale);
  const lnB = bigintLn(bigB, scale);
  const resultUnscaled = (lnX * targetScale) / lnB;
  const resStr = resultUnscaled.toString();
  if (resStr.length <= precision) {
    return "0." + resStr.padStart(precision, "0");
  }
  const intPart = resStr.slice(0, -precision);
  const decPart = resStr.slice(-precision);
  return `${intPart}.${decPart}`;
}

function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) {
      return false;
    }
  }
  return true;
}

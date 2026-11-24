var input = require("fs").readFileSync(0, "utf8");
var s = input.split("\n")[0].trim();
function longestSubstring(str) {
    var maxLength = 0;
    for (var i = 0; i < str.length; i++) {
        var current = "";
        for (var j = i; j < str.length; j++) {
            if (current.includes(str[j])) {
                break;
            }
            current = current + str[j];
            if (current.length > maxLength) {
                maxLength = current.length;
            }
        }
    }
    return maxLength;
}
console.log(longestSubstring(s));

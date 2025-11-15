//assign cookies
//greedy algorithm
var findContentChildren = function(g, s) {
    g.sort((a, b) => a - b);
    s.sort((a, b) => a - b);
    let childIndex = 0;
    let cookieIndex = 0;
    while (childIndex < g.length && cookieIndex < s.length) {
        if (s[cookieIndex] >= g[childIndex]) {
            childIndex++;
        }
        cookieIndex++;
    }
    return childIndex;
};

//activity selection
var eraseOverlapIntervals = function(intervals) {
    if (intervals.length === 0) return 0;
    intervals.sort((a, b) => a[1] - b[1]);
    let count = 0;
    let end = intervals[0][1];
    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < end) {
            count++;
        } else {
            end = intervals[i][1];
        }
    }
    return count;
};

//valid parentheses
var isValid = function(s) {
    const stack = [];
    const map = {')': '(', '}': '{', ']': '['};
    for (let char of s) {
        if (map[char]) {
            const topElement = stack.length === 0 ? '#' : stack.pop();
            if (topElement !== map[char]) {
                return false;
            } else {
                stack.pop();
            }
        } else {
            stack.push(char);
        }
    }
    return stack.length === 0;
};
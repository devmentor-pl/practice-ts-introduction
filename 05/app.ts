let mathMarks: number[] = [2, 4, 4, 3, 5]

function addMark(mark: number) {
    mathMarks.push(mark)
}

function averageMarks(mathMarks: number[]) {
    const sum = mathMarks.reduce((sum, mark) => sum + mark, 0)
    return sum / mathMarks.length;
}

function countMarks() {
    let arr: number[] = [0, 0, 0, 0, 0, 0, 0]
    for (let mark of mathMarks) {
        arr[mark]++
    }
    return arr
}

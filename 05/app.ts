let mathMarks: number[] = [2, 4, 4, 3, 5]

function addMark(mark: number) {
    if (Number.isInteger(mark) && mark >= 1 && mark <= 6)
        mathMarks.push(mark)
}

function averageMarks(mathMarks: number[]) {
    if (mathMarks.length !== 0) {
        const sum = mathMarks.reduce((sum, mark) => sum + mark, 0)
        return sum / mathMarks.length;
    } else {
        return "Nie dzielimy przez 0"
    }
}

function countMarks() {
    let arr: number[] = [0, 0, 0, 0, 0, 0, 0]
    for (let mark of mathMarks) {
        arr[mark]++
    }
    return arr
}
